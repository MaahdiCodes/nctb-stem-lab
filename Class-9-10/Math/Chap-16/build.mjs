// Builds self-contained offline lessons for General Math Chapter 16 (পরিমিতি):
// Inlines Platform/core/common.css, Platform/core/motion.js, src/chapter-config.js,
// and Platform/core/common.js into every src/*.html at the <!--#common--> marker.
// Run: node build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, 'src');
const core = join(dir, '..', '..', '..', 'core');

const meta = '<meta name="description" content="নবম-দশম শ্রেণির সাধারণ গণিত অধ্যায় ১৬ (পরিমিতি) — ত্রিভুজ, চতুর্ভুজ, সুষম বহুভুজ, বৃত্ত-বৃত্তকলা, ঘনবস্তু, ঘনক, সিলিন্ডার এবং অনুশীলনী ১৬.১–১৬.৪ ও বোর্ড সৃজনশীল।">';
const css = readFileSync(join(core, 'common.css'), 'utf8');
const motion = readFileSync(join(core, 'motion.js'), 'utf8');
const chapCfg = readFileSync(join(src, 'chapter-config.js'), 'utf8');
const commonJs = readFileSync(join(core, 'common.js'), 'utf8');
const common = `${meta}\n<style>\n${css}</style>\n<script>\n${motion}\n${chapCfg}\n${commonJs}</script>`;

for (const f of readdirSync(src).filter(n => n.endsWith('.html')).sort()) {
  const html = readFileSync(join(src, f), 'utf8');
  if (!html.includes('<!--#common-->')) throw new Error(`${f}: missing <!--#common--> marker`);
  writeFileSync(join(dir, f), html.replace('<!--#common-->', () => common));
  console.log('built', f);
}
