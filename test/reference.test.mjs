import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const PACKAGE = 'http-response-client';
const read = (path) => readFileSync(resolve(path), 'utf8').replaceAll('\r\n', '\n');
const manifest = JSON.parse(read(`node_modules/${PACKAGE}/package.json`));
const specifiers = Object.keys(manifest.exports)
  .filter((key) => key !== './package.json')
  .map((key) => `${PACKAGE}${key.slice(1)}`);

const section = (page, specifier) =>
  page.split(/^(?=## )/mu).find((part) => part.startsWith(`## \`${specifier}\``));

const library = await import(PACKAGE);
const statusRows = Object.entries(library)
  .filter(([, value]) => typeof value?.status === 'number')
  .map(([name, ErrorClass]) => {
    const error = new ErrorClass();
    return `| ${ErrorClass.status} | \`${name}\` | \`${error.name}\` | ${error.message} |`;
  })
  .sort();

for (const language of ['en', 'es']) {
  test(`the ${language} reference lists every entry point and runtime export`, async () => {
    const page = read(`docs/${language}/reference/entry-points.md`);
    const missing = [];
    for (const specifier of specifiers) {
      const listed = section(page, specifier);
      if (!listed) {
        missing.push(specifier);
        continue;
      }
      for (const name of Object.keys(await import(specifier))) {
        if (!listed.includes(`\n| \`${name}\` |`)) missing.push(`${specifier}: ${name}`);
      }
    }
    assert.deepEqual(missing, []);
  });

  test(`the ${language} errors table matches the package`, () => {
    const rows = read(`docs/${language}/reference/errors.md`).match(/^\| \d{3} \|.*$/gmu) ?? [];
    assert.deepEqual(rows.sort(), statusRows);
  });
}
