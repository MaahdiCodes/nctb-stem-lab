import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..', '..', '..');
const coreDir = path.join(rootDir, 'core');
const srcDir = path.join(__dirname, 'src');

const commonCss = fs.readFileSync(path.join(coreDir, 'common.css'), 'utf8');
const motionJs = fs.readFileSync(path.join(coreDir, 'motion.js'), 'utf8');
const commonJs = fs.readFileSync(path.join(coreDir, 'common.js'), 'utf8');
const chapterCfg = fs.readFileSync(path.join(srcDir, 'chapter-config.js'), 'utf8');

const commonBlock =
  `<style>\n${commonCss}\n</style>\n` +
  `<script>\n${chapterCfg}\n</script>\n` +
  `<script>\n${motionJs}\n</script>\n` +
  `<script>\n${commonJs}\n</script>`;

for (const file of fs.readdirSync(srcDir)) {
  if (!file.endsWith('.html')) continue;
  let html = fs.readFileSync(path.join(srcDir, file), 'utf8');
  if (html.includes('<!--#common-->')) {
    html = html.replace('<!--#common-->', commonBlock);
  }
  fs.writeFileSync(path.join(__dirname, file), html, 'utf8');
  console.log('built', file);
}
