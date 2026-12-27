import assert from 'node:assert/strict';
import test from 'node:test';
import { findSecrets } from '../scripts/scan-secrets.mjs';

test('finds credential patterns with their line', () => {
  const token = `npm_${'a'.repeat(36)}`;
  assert.deepEqual(findSecrets(`one\n${token}`), [{ name: 'npm token', line: 2 }]);
});

test('accepts variable names and placeholders', () => {
  assert.deepEqual(findSecrets('NPM_TOKEN=... npm_short'), []);
});
