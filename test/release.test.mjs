import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { parseCompleteVersion, parseTagReferences, resolveDocumentationRelease } from '../scripts/release.mjs';
import { resolveRelease } from '../scripts/resolve-release.mjs';
import { fixture } from './support/fixture.mjs';

const resolveFor = (input) =>
  resolveDocumentationRelease({ applicationVersion: '3.0.0', allTags: [], commitTags: [], ...input });

test('starts a release line at patch zero and increments within it', () => {
  assert.equal(resolveFor({}).publicationTag, 'v3.0.0');
  assert.equal(resolveFor({}).title, '3.x (3.0.0)');
  assert.equal(resolveFor({ allTags: ['v2.0.3', 'v2.0.4'] }).publicationTag, 'v3.0.0');
  assert.equal(resolveFor({ allTags: ['v2.0.4', 'v3.0.0', 'v3.0.2', 'other'] }).publicationTag, 'v3.0.3');
});

test('reuses the tag of the commit and never moves the edition backwards', () => {
  const release = resolveFor({ allTags: ['v3.0.0', 'v3.0.1'], commitTags: ['v3.0.0'] });
  assert.equal(release.publicationTag, 'v3.0.0');
  assert.equal(release.reused, true);
  assert.equal(release.publish, false);
});

test('rejects what the edition cannot hold', () => {
  assert.throws(() => resolveFor({ applicationVersion: '2.0.4' }), /only documents http-response-client 3\.x/u);
  assert.throws(() => resolveFor({ commitTags: ['v2.0.4'], allTags: ['v2.0.4'] }), /does not match/u);
  assert.throws(() => resolveFor({ commitTags: ['v3.0.0', 'v3.0.1'] }), /multiple release tags/u);
  assert.throws(() => parseCompleteVersion('3.0'), /complete stable/u);
});

test('resolves lightweight and annotated tags to their commits', () => {
  assert.deepEqual(parseTagReferences('v3.0.0\t\t1111\nv3.0.1\t2222\taaaa\n'), [
    { name: 'v3.0.0', target: '1111' },
    { name: 'v3.0.1', target: '2222' },
  ]);
});

test('resolves the publication of a commit from a repository', async (context) => {
  const directory = fixture(context, {
    'package.json': JSON.stringify({ devDependencies: { 'http-response-client': '3.0.0' } }),
  });
  execFileSync('git', ['init', '--quiet'], { cwd: directory });
  const output = await resolveRelease(directory, '0'.repeat(40));
  assert.equal(output.publication_tag, 'v3.0.0');
  assert.equal(output.publish, 'true');
  await assert.rejects(() => resolveRelease(directory, 'HEAD'), /complete Git object ID/u);
});
