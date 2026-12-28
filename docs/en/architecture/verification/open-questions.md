---
title: "Open questions"
description: "What the code of http-response-client does not answer, and what versions 3.0.3 and 3.1.0 resolved."
---

# Open questions

These pages were written from the code and its tests. They show what the library does, but not always whether it is intended. What they cannot answer is here.

## Open { #open }

| ID | Question | Affects |
| --- | --- | --- |
| Q-008 | Who confirms the goals, the priorities, the roles and what is out of scope? The code does not say. | Vision and requirements |

## Resolved in 3.1.0 { #resolved-3-1 }

| ID | Question | Answer |
| --- | --- | --- |
| Q-003 | A failed validation has one code in Elysia and another in `validate`. Should they be one code? | No. The codes that are sent do not change: [`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/elysia/index.ts#L77) sends `VALIDATION` and [`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/validation/error.ts#L36) `VALIDATION_FAILED`. `LibraryErrorCode` lists both ([`src/types/i18n.ts:38`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/types/i18n.ts#L38)), so a catalog can type a text for each |
| Q-006 | Flow A4 of testErrorResponse has no test. Should it have one? | It has one ([`test/testing.test.mjs:74`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/test/testing.test.mjs#L74)) |
| Q-007 | Who cleans `remote` and the original value before they are logged? | The application. The library passes them as they are ([`src/types/handler.ts:75`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/types/handler.ts#L75), [`src/types/client.ts:8`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/types/client.ts#L8)). The [logging guide](../../guides/logging.md#private-data) and [`examples/logging/redact.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/examples/logging/redact.mjs) show an `onError` that leaves out headers and body |
| Q-009 | Is there a limit for the time that rendering or reading an error may add? | No target is set. In one run of [`scripts/benchmark.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/scripts/benchmark.mjs) with Node.js 24.14.0, rendering an error took a median of 1.1 µs and a p95 of 1.2 µs, and reading one a median of 22.0 µs and a p95 of 30.9 µs. These figures come from one run, and they varied up to about 2 µs (render) and 42 µs (read) with the load of the machine |
| Q-010 | Should the server and the client share one list of reserved members? | They share it ([`src/core/reserved-members.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/core/reserved-members.ts#L5)) |

## Resolved in 3.0.3 { #resolved }

| ID | Question | Answer |
| --- | --- | --- |
| Q-001 | Should the description of a catalog entry of status 304 leave the content out? | The content is empty ([`src/openapi/index.ts:81`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/openapi/index.ts#L81)) |
| Q-002 | Should a message function that fails be tolerated in `errorResponses`, as it is when the error is created? | Both use the default message of the status ([`src/openapi/index.ts:94`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/openapi/index.ts#L94)) |
| Q-004 | Is an error of 500 intended for a response with a status above 599? | It is documented as intended ([`src/client/index.ts:46`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/client/index.ts#L46)) and tested ([`test/client.test.mjs:248`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/test/client.test.mjs#L248)) |
| Q-005 | Should the README say which errors with a status from 500 are exposed? | It says so ([`README.md:115`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/README.md#L115)) |
