// Run: node scripts/check.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = f => readFileSync(join(root, f), 'utf8');
const errors = [];
const page = read('index.html'), boot = read('kit/bootstrap.md');

const unescape = t => t.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const embedded = page.match(/<pre id="bootPre">([\s\S]*?)<\/pre>/)?.[1] ?? '';
if (unescape(embedded) !== boot.split('\n---\n').slice(1).join('\n---\n').trim()) errors.push('embedded prompt differs from kit/bootstrap.md');

const walk = d => readdirSync(d).filter(n => n !== '.git' && n !== 'scripts').flatMap(n => {
  const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(root);
const kit = files.map(f => relative(root, f)).filter(f => f.startsWith('kit/'));

// every kit file that the page or a kit file points to exists
for (const [name, text] of [['index.html', page], ...kit.map(f => [f, read(f)])])
  for (const [, f] of text.matchAll(/(?:href="|compendium-method\/)(kit\/[\w./-]+\.md)/g))
    if (!existsSync(join(root, f))) errors.push(`${name}: missing ${f}`);

const allIds = [...page.replace(/<script>[\s\S]*<\/script>/, '').matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
const ids = new Set(allIds);
for (const id of ids) if (allIds.indexOf(id) !== allIds.lastIndexOf(id)) errors.push(`duplicate id ${id}`);
for (const [, id] of page.matchAll(/(?:href="#|\['#?)([a-z][\w-]*)"/g)) if (!ids.has(id)) errors.push(`no target for #${id}`);

const stale = [/flux/i, /headquarters/i, /gumroad/i, /spectral/i, /hanken/i, /\bclay\b/i, /mid-2026/i,
  /Settings → Capabilities/i, /Settings → Connectors/i, /Cowork is literally a tab/i, /recommended_model: sonnet/i, /wisprflow/i, /DEPLOY/,
  /data-theme|themeToggle|prefers-color-scheme/, /\{\{/, /data source|Notion ID|Work Dashboard|meeting-page-body|Cal Event|AI Notes|Previous Meeting|\bfleet\b/i,
  /daily-sync|meeting-hydration|-template\.md|session-audit-procedure|real-world/i];
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const re of stale) if (re.test(text)) errors.push(`${relative(root, f)}: stale term ${re}`);
}
// no dash punctuation and no banned words: kit files, page text and the strings the script renders.
// A word in backticks is quoted, so the list of words to avoid may name them.
const banned = /\b(delve|robust|comprehensive|seamless(ly)?|leverage[sd]?|crucial|genuinely|actually|not (just|only) [^.]{3,60}? but)\b/i;
for (const f of files.map(f => relative(root, f)).filter(f => /\.(md|html)$/.test(f))) {
  const text = read(f).replace(/<style>[\s\S]*?<\/style>/, '').replace(/`[^`\n$]+`/g, 'x');
  const prose = f.endsWith('.md') ? text : text + read(f).match(/<script>[\s\S]*<\/script>/)[0];
  if (/[—–]|\\u201[34]/.test(prose)) errors.push(`${f}: em or en dash`);
  const word = prose.match(banned)?.[0];
  if (word) errors.push(`${f}: banned word "${word}"`);
}

// both skill upload paths and their requirement, on the page and in the prompt
const install = page.match(/<section id="install">[\s\S]*?<\/section>/)?.[0] ?? '';
for (const [name, text] of [['index.html install steps', install.replace(/<pre[\s\S]*?<\/pre>|<[^>]+>/g, '')], ['kit/bootstrap.md', boot]])
  for (const need of [/code execution/i, /Upload plugin/, /Upload a skill/])
    if (!need.test(text.replaceAll('**', ''))) errors.push(`${name}: missing ${need}`);

// every folder the setup creates is in the page's tree
const tree = page.match(/<ul class="tree">[\s\S]*?<\/section>/)?.[0] ?? '';
const system = read('kit/llm-wiki-hq-system.md');
const folders = new Set([...(boot + system).matchAll(/`([\w.][\w./]*\/)`|[├└]── (\w+\/)/g)].map(m => m[1] ?? m[2]));
for (const f of folders)
  if (!['entities/', 'concepts/'].includes(f) && !tree.includes(`<code>${f}</code>`)) errors.push(`page tree lacks ${f}`);

if (errors.length) { console.log(errors.map(e => 'FAIL ' + e).join('\n')); process.exit(1); }
console.log(`OK: ${files.length} files, ${ids.size} ids`);
