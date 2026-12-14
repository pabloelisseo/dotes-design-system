#!/usr/bin/env node
// Penpot exports tokens in the Tokens Studio multi-set format:
//   { "<set>": { ...tree with $value/$type... }, "$themes": [], "$metadata": {...} }
// Numbers are strings ("16"), types are Tokens Studio names (spacing, fontSizes…).
// This script merges the active sets in order and rewrites every token as strict
// DTCG (Design Tokens Format Module 2025.10), so any DTCG tool can read it.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const DIMENSION_TYPES = new Set([
  'spacing', 'sizing', 'dimension', 'borderRadius', 'borderWidth', 'fontSizes',
]);

const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v.trim());

/** Convert one Tokens Studio token to DTCG. Returns { $type, $value, $extensions }. */
export function convertToken(token, path) {
  const { $type: tsType, $value: raw, $description } = token;
  const out = {};
  const ext = { 'es.penpot': { type: tsType } };
  const where = path.join('.');

  if (tsType === 'color') {
    out.$type = 'color';
    out.$value = isRef(raw) ? raw : normaliseHex(raw, where);
  } else if (DIMENSION_TYPES.has(tsType)) {
    out.$type = 'dimension';
    out.$value = isRef(raw) ? raw : { value: toNumber(raw, where), unit: 'px' };
  } else if (tsType === 'fontWeights') {
    out.$type = 'fontWeight';
    out.$value = isRef(raw) ? raw : toNumber(raw, where);
  } else if (tsType === 'fontFamilies') {
    out.$type = 'fontFamily';
    out.$value = isRef(raw)
      ? raw
      : (Array.isArray(raw) ? raw : String(raw).split(',')).map((s) => s.trim()).filter(Boolean);
  } else if (tsType === 'number' || tsType === 'opacity') {
    out.$type = 'number';
    out.$value = isRef(raw) ? raw : toNumber(raw, where);
  } else {
    throw new Error(`Unsupported Penpot token type "${tsType}" at ${where}. Add a mapping in transform.mjs.`);
  }
  if ($description) out.$description = $description;
  out.$extensions = ext;
  return out;
}

function toNumber(v, where) {
  if (typeof v === 'number') return v;
  const s = String(v).trim().replace(/px$/, '');
  const n = Number(s);
  if (!Number.isFinite(n)) throw new Error(`Expected a number at ${where}, got "${v}". Math expressions are not supported yet.`);
  return n;
}

function normaliseHex(v, where) {
  const s = String(v).trim();
  if (!/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)) throw new Error(`Expected a hex colour at ${where}, got "${v}"`);
  return s.toUpperCase();
}

function walk(node, path, visit) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (value && typeof value === 'object' && '$value' in value) visit(value, [...path, key]);
    else if (value && typeof value === 'object') walk(value, [...path, key], visit);
  }
}

function setDeep(obj, path, value) {
  let n = obj;
  for (const p of path.slice(0, -1)) n = n[p] ??= {};
  n[path.at(-1)] = value;
}

/** Merge the active sets (in tokenSetOrder) into one DTCG tree. */
export function transform(penpotJson) {
  const meta = penpotJson.$metadata ?? {};
  const order = meta.tokenSetOrder ?? Object.keys(penpotJson).filter((k) => !k.startsWith('$'));
  const active = new Set(meta.activeSets ?? order);
  const tree = {};
  const seen = new Map();
  for (const set of order) {
    if (!active.has(set) || !penpotJson[set]) continue;
    walk(penpotJson[set], [], (token, path) => {
      const name = path.join('.');
      if (seen.has(name)) console.warn(`warn: ${name} in "${set}" overrides "${seen.get(name)}"`);
      seen.set(name, set);
      const dtcg = convertToken(token, path);
      dtcg.$extensions['es.penpot'].set = set;
      setDeep(tree, path, dtcg);
    });
  }
  // Fail early on broken references, so a typo in Penpot never reaches CSS.
  walk(tree, [], (token, path) => {
    if (isRef(token.$value)) {
      const target = token.$value.slice(1, -1).split('.');
      let n = tree;
      for (const p of target) n = n?.[p];
      if (!n || !('$value' in n)) throw new Error(`${path.join('.')} references missing token ${token.$value}`);
    }
  });
  return { tree, count: seen.size };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) {
    console.error('usage: transform.mjs <penpot-tokens.json> <out.dtcg.json>');
    process.exit(1);
  }
  const { tree, count } = transform(JSON.parse(await readFile(input, 'utf8')));
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(tree, null, 2) + '\n');
  console.log(`✓ ${count} tokens → ${output}`);
}
