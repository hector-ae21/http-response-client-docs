# Contributing

Thank you for improving the documentation of http-response-client.

## Content contract

- Describe released behavior of the version pinned in `package.json`.
- Write plain English with short sentences. Lead with the reader's goal.
- Change both languages together. A Spanish page keeps the code blocks and the
  anchors of its English page, addresses the reader as `tú` and leaves code,
  options, keys and command output as they are.
- State prerequisites, result and recovery for procedures.
- Never include real tokens, private project data or identifiable production
  examples.
- Do not expose private planning or development context in public content.

## Code examples

Every `ts` and `js` block of the English pages is type-checked in strict mode
against the installed package. Examples are ES modules.

- Mark an example that must also run with `<!-- run -->` on the line before its
  block. It runs with Node.js, must end on its own within ten seconds and fails
  the check when it exits with an error.
- Give a block a file name as its title to split a program into files of one
  page: ```` ```ts title="errors.ts" ````. Blocks with the same title are one
  file, in page order, and the files of a page can import each other with a `.js`
  extension. A block without such a title is a file of its own.
- Use another language, such as `text`, for a fragment that is not a program.
- A package that an example imports must be a development dependency.

The test suite requires the Spanish page to hold the same code blocks.

## Development setup

See the [README](README.md#local-development).

## Verification

```console
npm run verify
```

It checks Markdown and spelling, runs the tests, type-checks and runs the
examples, compares the diagrams with their sources, checks version references,
pinned actions and credential patterns, builds the site strictly, and checks
layout, HTML, links, external resources and WCAG 2.2 AA accessibility. The
browser checks need `npx playwright install chromium`.

## Versioning

Every merge to the default `v3.x` branch creates an immutable publication tag and
GitHub Release, and updates the `3.x` edition in place. A page about something
that arrived after `3.0.0` says **Available since**, and each `3.x` version gets a
row in `docs/en/releases/index.md` and `docs/es/releases/index.md`.

## Pull requests

Use a focused branch from `v3.x` and
[Conventional Commits](https://www.conventionalcommits.org). The pull-request
workflow builds a preview artifact; it cannot deploy the public site.
