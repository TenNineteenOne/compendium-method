// Run: node scripts/check.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = f => readFileSync(join(root, f), 'utf8');
const errors = [];
const page = read('index.html'), boot = read('kit/bootstrap.md');

const embedded = page.match(/<script type="text\/plain" id="bootFallback">\n([\s\S]*?)\n<\/script>/)?.[1];
if (embedded?.trim() !== boot.split('\n---\n').slice(1).join('\n---\n').trim()) errors.push('embedded bootstrap differs from kit/bootstrap.md');

for (const [, f] of (page + boot).matchAll(/(?:href="|\{\{KIT_BASE_URL\}\}\/)(kit\/[\w./-]+\.md)/g))
  if (!existsSync(join(root, f))) errors.push(`missing kit file: ${f}`);

// kit templates keep their own {{PLACEHOLDERS}} for the reader; the page and the prompt may not
for (const [name, text] of [['index.html', page], ['kit/bootstrap.md', boot]])
  for (const [p] of text.matchAll(/\{\{[A-Z_]+\}\}/g))
    if (p !== '{{KIT_BASE_URL}}') errors.push(`${name}: placeholder ${p}`);

const ids = new Set([...page.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
for (const [, id] of page.matchAll(/(?:href="#|\['#?)([a-z][\w-]*)"/g)) if (!ids.has(id)) errors.push(`no target for #${id}`);

const stale = [/flux/i, /headquarters/i, /gumroad/i, /spectral/i, /hanken/i, /\bclay\b/i, /mid-2026/i,
  /Settings → Capabilities/i, /Settings → Connectors/i, /Cowork is literally a tab/i, /recommended_model: sonnet/i, /wisprflow/i, /DEPLOY/,
  /data-theme|themeToggle|prefers-color-scheme/];
const walk = d => readdirSync(d).filter(n => n !== '.git' && n !== 'scripts').flatMap(n => {
  const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(root);
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const re of stale) if (re.test(text)) errors.push(`${relative(root, f)}: stale term ${re}`);
}
// no dash punctuation in the page or the install prompt
for (const [name, text] of [['index.html', page.replace(/<style>[\s\S]*?<\/style>|<script>[\s\S]*<\/script>/g, '')], ['kit/bootstrap.md', boot]])
  if (/[—–]/.test(text)) errors.push(`${name}: em or en dash`);

if (errors.length) { console.log(errors.map(e => 'FAIL ' + e).join('\n')); process.exit(1); }
console.log(`OK: ${files.length} files, ${ids.size} ids`);
