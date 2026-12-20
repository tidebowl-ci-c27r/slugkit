'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { slugify } = require('../index.js');

test('lowercases and joins words', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('strips accents and punctuation', () => {
  assert.equal(slugify('Crème Brûlée, à la carte!'), 'creme-brulee-a-la-carte');
});

test('supports a custom separator', () => {
  assert.equal(slugify('a b c', { separator: '_' }), 'a_b_c');
});

test('trims to maxLength without a trailing separator', () => {
  assert.equal(slugify('one two three', { maxLength: 8 }), 'one-two');
});

test('rejects non-strings', () => {
  assert.throws(() => slugify(42), TypeError);
});
