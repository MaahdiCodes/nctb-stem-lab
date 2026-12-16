// Builds self-contained offline lessons for General Math Chapter 6 (রেখা, কোণ ও ত্রিভুজ):
// Inlines Platform/core/common.css, Platform/core/motion.js, src/chapter-config.js,
// and Platform/core/common.js into every src/*.html at the <!--#common--> marker.
// Run: node build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, 'src');
const core = join(dir, '..', '..', '..', 'core');

const meta = '<meta name="description" content="নবম-দশম শ্রেণির সাধারণ গণিত অধ্যায় ৬ (রেখা, কোণ ও ত্রিভুজ) — ইউক্লিডের স্বীকার্য, কোণের প্রকারভেদ, সমান্তরাল রেখা, ত্রিভুজের কোণ-সমষ্টি, সর্বসমতা, অসমতা, মধ্যবিন্দু ও পিথাগোরাস উপপাদ্য।">';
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
