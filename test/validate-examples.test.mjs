import assert from 'node:assert/strict';
import test from 'node:test';
import { exampleFiles, validateExamples } from '../scripts/validate-examples.mjs';
import { fixture } from './support/fixture.mjs';

const block = (code, info = 'ts') => `\`\`\`${info}\n${code}\n\`\`\`\n`;
const run = (code, info) => `<!-- run -->\n\n${block(code, info)}`;
const good = [
  "import { createError } from 'http-response-client';",
  'const error = createError(404);',
  "if (error.status !== 404) throw new Error('unexpected status');",
].join('\n');

test('joins the blocks of one title and keeps the others apart', () => {
  const page = [
    block('const a = 1;', 'ts title="a.ts"'),
    block('const b = 2;', 'js'),
    run('const c = a;', 'ts title="a.ts"'),
    block('name: x', 'yaml'),
  ].join('\n');
  assert.deepEqual(exampleFiles(page), [
    { name: 'a.ts', code: 'const a = 1;\nconst c = a;\n', run: true },
    { name: 'block-2.js', code: 'const b = 2;\n', run: false },
  ]);
  assert.throws(() => exampleFiles(`<!-- run -->\n\n${block('x', 'yaml')}`), /not followed/u);
});

test('type-checks and runs the examples against the package', (context) => {
  const docs = fixture(context, {
    'a/page.md': [
      block('export const id = 42;', 'ts title="ids.ts"'),
      run(`import { id } from './ids.js';\n${good}\nif (id !== 42) throw new Error('unexpected id');`, 'ts title="main.ts"'),
    ].join('\n'),
    'b.md': run(good, 'js'),
  });
  assert.deepEqual(validateExamples(docs), { pages: 2, files: 3, run: 2 });
});

test('rejects an example that does not type-check', (context) => {
  const docs = fixture(context, { 'page.md': block(good.replace('createError', 'createFault')) });
  assert.throws(() => validateExamples(docs), /do not type-check[\s\S]*page\/block-1\.ts[\s\S]*createFault/u);
});

test('rejects a marked example that fails when run', (context) => {
  const docs = fixture(context, { 'page.md': run(good.replace('404', '500')) });
  assert.throws(() => validateExamples(docs), /fail when run[\s\S]*page\.md[\s\S]*unexpected status/u);
});
