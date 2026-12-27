import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePins } from '../scripts/validate-pins.mjs';

test('accepts references that match the pinned package', () => {
  const pages = new Map([
    ['a.md', 'npm install http-response-client@3.0.0'],
    ['b.md', 'https://github.com/hector-ae21/http-response-client/blob/v3.0.0/README.md'],
    ['c.md', 'npm install http-response-client'],
  ]);
  assert.deepEqual(validatePins({ pinned: '3.0.0', pages }), { checked: 2 });
});

test('rejects every kind of stale reference', () => {
  for (const reference of [
    'http-response-client@2.0.4',
    'https://github.com/hector-ae21/http-response-client/blob/v2.0.4/README.md',
  ]) {
    const pages = new Map([['a.md', reference]]);
    assert.throws(() => validatePins({ pinned: '3.0.0', pages }), /names 2\.0\.4, not 3\.0\.0/u);
  }
});
