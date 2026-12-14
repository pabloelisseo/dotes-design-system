// Builds dist/es-frontend.css and dist/es-frontend.js.
//  - CSS: src/es-frontend.css (core, with @imports inlined), then every
//    src/components/<id>/<id>.css in alphabetical order.
//  - JS: every src/components/<id>/<id>.js, concatenated. Each file must be
//    self-contained (no imports) and only enhance markup that already works
//    without JavaScript, usually by defining a custom element.
// Kept dependency-free on purpose; swap for Lightning CSS / esbuild when we need minifying.
import { readFile, writeFile, mkdir, readdir, access } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';

async function inline(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  const css = await readFile(file, 'utf8');
  const parts = [];
  let last = 0;
  for (const m of css.matchAll(/@import\s+["']([^"']+)["'];\s*/g)) {
    parts.push(css.slice(last, m.index));
    parts.push(await inline(resolve(dirname(file), m[1]), seen));
    last = m.index + m[0].length;
  }
  parts.push(css.slice(last));
  return parts.join('');
}

const exists = (p) => access(p).then(() => true, () => false);
const ids = (await readdir('src/components', { withFileTypes: true }))
  .filter((d) => d.isDirectory()).map((d) => d.name).sort();

let css = await inline(resolve('src/es-frontend.css'));
let js = '// .ES Frontend — optional enhancements. Generated; do not edit.\n';
const withJs = [];
for (const id of ids) {
  const cssFile = join('src/components', id, `${id}.css`);
  const jsFile = join('src/components', id, `${id}.js`);
  if (await exists(cssFile)) css += `\n/* ---- ${id} ---- */\n` + await inline(resolve(cssFile));
  if (await exists(jsFile)) { js += `\n// ---- ${id} ----\n{\n${await readFile(jsFile, 'utf8')}\n}\n`; withJs.push(id); }
}

await mkdir('dist', { recursive: true });
await writeFile('dist/es-frontend.css', css);
await writeFile('dist/es-frontend.js', js);
console.log(`✓ dist/es-frontend.css (${(css.length / 1024).toFixed(1)} KB, ${ids.length} components)`);
console.log(`✓ dist/es-frontend.js (${withJs.length ? withJs.join(', ') : 'no enhancements'})`);
