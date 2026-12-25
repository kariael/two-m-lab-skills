// Builds a one-file index page of the projects in a folder.
// Reads names and dates only. No dependencies, no network.
import { readdirSync, statSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve, extname, basename, relative, sep } from 'node:path';

const args = process.argv.slice(2);
const outAt = args.indexOf('--out');
const outName = outAt >= 0 ? args.splice(outAt, 2)[1] : 'indice.html';
if (!args[0]) { console.error('Usage: node index.mjs <projects folder> [--out name.html]'); process.exit(1); }
const root = resolve(args[0]);
if (!outName || basename(outName) !== outName || !/\.html$/i.test(outName)) { console.error('--out must be a plain .html file name'); process.exit(1); }
if (!existsSync(root) || !statSync(root).isDirectory()) { console.error(`Not a folder: ${root}`); process.exit(1); }

const MARK = '<!-- donde:index -->';
const OLD = '<!-- donde-quedo:index -->'; // el nombre anterior
const out = join(root, outName);
if (existsSync(out) && ![MARK, OLD].some(m => readFileSync(out, 'utf8').includes(m))) {
  console.error(`${out} already exists and was not made by this script. Use --out <name>.html`); process.exit(1);
}

const SKIP = new Set(['node_modules', 'dist', 'build', 'vendor', '__pycache__', 'coverage', 'Library']);
const PAGES = new Set(['.html', '.htm']);
const DOCS = new Set(['.md', '.pdf', '.docx', '.xlsx', '.pptx', '.fig']);
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const href = p => relative(root, p).split(sep).map(encodeURIComponent).join('/');

function walk(dir, depth, found) {
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return found; }
  for (const e of entries) {
    if (e.name.startsWith('.') || e.isSymbolicLink()) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (depth < 5 && !SKIP.has(e.name)) walk(p, depth + 1, found); continue; }
    if (!e.isFile()) continue;
    let t; try { t = statSync(p).mtimeMs; } catch { continue; }
    found.last = Math.max(found.last, t);
    const x = extname(e.name).toLowerCase();
    if (PAGES.has(x)) found.pages.push({ p, t }); else if (DOCS.has(x)) found.docs.push({ p, t });
  }
  return found;
}

const projects = readdirSync(root, { withFileTypes: true })
  .filter(e => e.isDirectory() && !e.name.startsWith('.') && !SKIP.has(e.name))
  .map(e => ({ name: e.name, dir: join(root, e.name), ...walk(join(root, e.name), 0, { pages: [], docs: [], last: 0 }) }))
  .sort((a, b) => b.last - a.last);

const LIMIT = 8;
const date = t => t ? new Date(t).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Sin archivos';
const list = (title, items, dir) => {
  if (!items.length) return '';
  items.sort((a, b) => b.t - a.t);
  const li = i => `<li><a href="${href(i.p)}">${esc(relative(dir, i.p))}</a></li>`;
  const rest = items.slice(LIMIT);
  return `<h3>${title}</h3><ul>${items.slice(0, LIMIT).map(li).join('')}</ul>` +
    (rest.length ? `<details><summary>${rest.length} más</summary><ul>${rest.map(li).join('')}</ul></details>` : '');
};

writeFileSync(out, `<!DOCTYPE html>
${MARK}
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mis proyectos</title>
<style>
:root{color-scheme:light dark;--bg:light-dark(#FAF8F4,#12201F);--ink:light-dark(#12302F,#EFEBE2);--soft:light-dark(#53686A,#A9B9B6);--line:light-dark(#DDD9CF,#2B3D3B);--link:light-dark(#A63F0C,#F59A66)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:1.0625rem/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:68rem;margin:0 auto;padding:3.5rem 1.5rem 5rem}h1,h2{font-family:ui-serif,Georgia,serif;font-weight:400;line-height:1.15}
h1{font-size:clamp(2.25rem,6vw,3.5rem);margin:0 0 1.5rem}h2{font-size:1.625rem;margin:0;overflow-wrap:anywhere}h3{font-size:1rem;margin:1.25rem 0 .35rem}
label{display:block;margin-bottom:.4rem}input{width:min(100%,26rem);font:inherit;color:inherit;background:transparent;border:1px solid var(--soft);border-radius:.4rem;padding:.65rem .85rem}
section{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1rem 3rem;padding:2rem 0;border-top:1px solid var(--line)}section:first-of-type{margin-top:2.5rem}section[hidden]{display:none}
p{margin:.35rem 0 0;color:var(--soft)}ul{margin:0;padding:0;list-style:none}li{padding:.2rem 0;overflow-wrap:anywhere}a{color:var(--link);text-underline-offset:.2em}h3:first-child{margin-top:0}
summary{cursor:pointer;padding:.35rem 0}:focus-visible{outline:2px solid var(--link);outline-offset:3px}@media(max-width:44rem){section{grid-template-columns:1fr}}
</style></head><body><main>
<h1>Mis proyectos</h1>
<label for="q">Buscar proyecto o archivo</label><input id="q" type="search" autocomplete="off">
${projects.map(p => `<section><div><h2><a href="${href(p.dir)}/">${esc(p.name)}</a></h2><p>${date(p.last)}</p></div><div>${list('Páginas', p.pages, p.dir)}${list('Documentos', p.docs, p.dir)}${p.pages.length + p.docs.length ? '' : '<p>Sin páginas ni documentos.</p>'}</div></section>`).join('\n') || '<p>No hay carpetas de proyectos aquí.</p>'}
<p id="none" role="status" hidden>Nada coincide con esa búsqueda.</p>
</main><script>
const q=document.getElementById('q'),s=[...document.querySelectorAll('section')],n=document.getElementById('none');
q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let k=0;for(const x of s){x.hidden=!x.textContent.toLowerCase().includes(v);if(!x.hidden)k++;const d=x.querySelectorAll('details');d.forEach(e=>e.open=!!v)}n.hidden=k>0||!s.length});
</script></body></html>
`);
console.log(`${out}\nProjects: ${projects.length}`);
