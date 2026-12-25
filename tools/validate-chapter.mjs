// Universal static validator for any built NCTB chapter directory.
// Usage (from NCTB root or Platform root):
//   node Platform/tools/validate-chapter.mjs Class-9-10/Math/Chap-01
//   node tools/validate-chapter.mjs Class-9-10/Math/Chap-02
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dir = path.dirname(fileURLToPath(import.meta.url));
const platformRoot = path.resolve(__dir, '..');
const targetArg = process.argv[2];

if (!targetArg) {
  console.error('Usage: node tools/validate-chapter.mjs <relative-path-under-Platform>');
  process.exit(1);
}

const dir = path.isAbsolute(targetArg)
  ? targetArg
  : fs.existsSync(targetArg)
    ? path.resolve(targetArg)
    : path.resolve(platformRoot, targetArg);

if (!fs.existsSync(dir)) {
  console.error('Directory not found:', dir);
  process.exit(1);
}

// Exact exported API of Platform/core/common.js
const VALID_L_API = new Set([
  'init', 'show', 'f', 'fmtTree', 'BN', 'atoms', 'at', 'ball', 'col', 'mix',
  'tone', 'good', 'bad', 'pop', 'fanfare', 'confetti', 'win', 'star',
  'showToast', 'say', 'shake', 'shuffle', 'clamp', 'visible', 'draggable',
  'drag', 'svgPt', 'quiz', 'sort', 'order', 'match', 'steps', 'bars',
  'balancer', 'cell', 'solve', 'rapidCheck', 'mission', '$', 'h', 'M'
]);

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html')).sort();
if (!files.length) {
  console.error('No built .html files found in:', dir);
  process.exit(1);
}

let errs = 0;
const fail = (f, msg) => { console.error(`  [ERR] ${f}: ${msg}`); errs++; };

for (const f of files) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8');

  if (html.includes('<!--#common-->')) {
    fail(f, 'Unbuilt <!--#common--> marker found — run build.mjs!');
  }

  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  scripts.forEach((m, i) => {
    try {
      new Function(m[1]);
    } catch (e) {
      fail(f, `Script #${i} syntax error: ${e.message}`);
    }
    if (/\btrail\s*:\s*true\b/.test(m[1])) {
      fail(f, `Script #${i} uses trail: true (must be an SVG layer node or null)`);
    }
  });

  const bodyScript = scripts[scripts.length - 1]?.[1] || '';

  // Check all L.* method calls against real common.js exports
  for (const m of bodyScript.matchAll(/\bL\.([A-Za-z_$][\w$]*)/g)) {
    if (!VALID_L_API.has(m[1])) {
      fail(f, `Unknown API call L.${m[1]} (not exported by Platform/core/common.js)`);
    }
  }

  // Check L.rapidCheck does not pass objects instead of HTML strings
  const rcMatch = bodyScript.match(/L\.rapidCheck\([\s\S]*?\[([\s\S]*?)\]/);
  if (rcMatch && /\{\s*t\s*:/.test(rcMatch[1])) {
    fail(f, 'L.rapidCheck expects an array of strings, not {t, d} objects');
  }

  // Check DOM IDs referenced via getElementById exist in the HTML
  const ids = new Set([...html.matchAll(/\bid=['"]([^'"]+)['"]/g)].map(m => m[1]));
  for (const m of bodyScript.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)) {
    const id = m[1];
    if (!ids.has(id) && !/^L-/.test(id)) {
      fail(f, `Missing DOM element for getElementById('${id}')`);
    }
  }

  // Check relative .html links exist on disk
  for (const m of html.matchAll(/href=['"]([^'"#]+?\.html)(?:#[^'"]*)?['"]/g)) {
    const target = path.resolve(dir, m[1]);
    if (!fs.existsSync(target)) {
      fail(f, `Broken href target: ${m[1]}`);
    }
  }

  // Lesson files (not index.html) must call L.init(...)
  if (f !== 'index.html' && !/\bL\.init\s*\(/.test(bodyScript)) {
    fail(f, 'Lesson is missing L.init({...}) call');
  }
}

console.log(`Validated ${files.length} HTML files in ${path.relative(platformRoot, dir)}. Errors: ${errs}`);
if (errs) process.exit(1);
