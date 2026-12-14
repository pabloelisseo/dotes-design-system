// Style Dictionary build: strict DTCG → CSS custom properties, SCSS, JS and JSON.
import StyleDictionary from 'style-dictionary';

const PREFIX = 'es';
const isFontSize = (t) => t.path[0] === 'font' && t.path[1] === 'size';

// DTCG dimensions are { value, unit }. Font sizes go out in rem so text follows
// the user's browser font size; everything else stays in px, as in Penpot.
StyleDictionary.registerTransform({
  name: 'es/dimension',
  type: 'value',
  transitive: true,
  filter: (t) => (t.$type ?? t.type) === 'dimension',
  transform: (t) => {
    const v = t.$value ?? t.value;
    if (typeof v !== 'object') return v;
    if (v.value === 0) return '0';
    if (isFontSize(t) && v.unit === 'px') return `${v.value / 16}rem`;
    return `${v.value}${v.unit}`;
  },
});

StyleDictionary.registerTransform({
  name: 'es/fontFamily',
  type: 'value',
  transitive: true,
  filter: (t) => (t.$type ?? t.type) === 'fontFamily',
  transform: (t) => {
    const v = t.$value ?? t.value;
    const list = Array.isArray(v) ? v : [v];
    const quoted = list.map((f) => (/\s/.test(f) ? `"${f}"` : f));
    return [...quoted, 'system-ui', 'sans-serif'].join(', ');
  },
});

// meta.json: one row per token, for the documentation site.
StyleDictionary.registerFormat({
  name: 'es/meta',
  format: ({ dictionary }) =>
    JSON.stringify(
      dictionary.allTokens.map((t) => ({
        name: t.path.join('.'),
        cssVar: `--${t.name}`,
        type: t.$type,
        value: t.$value,
        reference: typeof t.original.$value === 'string' && t.original.$value.startsWith('{')
          ? t.original.$value.slice(1, -1)
          : null,
        set: t.$extensions?.['es.penpot']?.set ?? null,
        description: t.$description ?? '',
      })),
      null,
      2,
    ) + '\n',
});

const transforms = ['attribute/cti', 'name/kebab', 'es/dimension', 'es/fontFamily'];
const header = { fileHeader: 'es/header' };
StyleDictionary.registerFileHeader({
  name: 'es/header',
  fileHeader: () => ['Generated from the .ES Penpot file. Do not edit by hand.', 'Run `npm run build -w @es/tokens`.'],
});

const sd = new StyleDictionary({
  source: ['build/tokens.dtcg.json'],
  usesDtcg: true,
  log: { verbosity: 'default', warnings: 'error' },
  platforms: {
    css: {
      prefix: PREFIX,
      transforms,
      buildPath: 'dist/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true, ...header } }],
    },
    scss: {
      prefix: PREFIX,
      transforms,
      buildPath: 'dist/',
      files: [{ destination: '_tokens.scss', format: 'scss/variables', options: { outputReferences: true, ...header } }],
    },
    js: {
      prefix: PREFIX,
      transforms: ['attribute/cti', 'name/camel', 'es/dimension', 'es/fontFamily'],
      buildPath: 'dist/',
      files: [
        { destination: 'tokens.js', format: 'javascript/es6', options: header },
        { destination: 'tokens.d.ts', format: 'typescript/es6-declarations', options: header },
      ],
    },
    json: {
      prefix: PREFIX,
      transforms,
      buildPath: 'dist/',
      files: [
        { destination: 'tokens.json', format: 'json/nested' },
        { destination: 'meta.json', format: 'es/meta' },
      ],
    },
  },
});

await sd.buildAllPlatforms();
