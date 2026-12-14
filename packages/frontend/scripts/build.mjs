// Bundles src/es-frontend.css (and its @imports) into dist/es-frontend.css.
// Kept dependency-free on purpose; swap for Lightning CSS when we need minifying.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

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

const out = await inline(resolve('src/es-frontend.css'));
await mkdir('dist', { recursive: true });
await writeFile('dist/es-frontend.css', out);
console.log(`✓ dist/es-frontend.css (${(out.length / 1024).toFixed(1)} KB)`);
