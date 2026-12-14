import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transform, convertToken } from './transform.mjs';

const penpot = JSON.parse(readFileSync(new URL('../penpot/tokens.json', import.meta.url), 'utf8'));

test('converts every token from the Penpot export', () => {
  const { count } = transform(penpot);
  assert.equal(count, 93);
});

test('strings become numbers, types become DTCG', () => {
  assert.deepEqual(convertToken({ $type: 'spacing', $value: '24' }, ['s']).$value, { value: 24, unit: 'px' });
  assert.equal(convertToken({ $type: 'fontWeights', $value: '600' }, ['w']).$value, 600);
  assert.equal(convertToken({ $type: 'fontWeights', $value: '600' }, ['w']).$type, 'fontWeight');
  assert.deepEqual(convertToken({ $type: 'fontFamilies', $value: 'Poppins' }, ['f']).$value, ['Poppins']);
  assert.equal(convertToken({ $type: 'color', $value: '#1a4b8c' }, ['c']).$value, '#1A4B8C');
});

test('references are kept as references', () => {
  const { tree } = transform(penpot);
  assert.equal(tree.color.action.primary.bg.$value, '{color.blue.700}');
  assert.equal(tree.button['padding-x'].$value, '{spacing.5}');
});

test('broken references fail the build', () => {
  const bad = { a: { x: { $type: 'color', $value: '{color.nope}' } }, $metadata: { tokenSetOrder: ['a'] } };
  assert.throws(() => transform(bad), /missing token/);
});

test('unknown token types fail loudly', () => {
  assert.throws(() => convertToken({ $type: 'shadow', $value: '' }, ['x']), /Unsupported/);
});
