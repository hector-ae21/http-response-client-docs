---
title: "Open questions"
description: "What the code of http-response-client does not answer, and what version 3.0.3 resolved."
---

# Open questions

These pages were written from the code and its tests. They show what the library does, but not always whether it is intended. What they cannot answer is here.

## Open { #open }

| ID | Question | Affects |
| --- | --- | --- |
| Q-003 | A failed validation has the code `VALIDATION` in Elysia ([`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/elysia/index.ts#L77)) and `VALIDATION_FAILED` in `validate` ([`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/validation/error.ts#L36)). `LibraryErrorCode` lists only the second ([`src/types/i18n.ts:35`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/i18n.ts#L35)), so texts typed with a catalog cannot hold the first. Should they be one code? | translateError, validateRequest |
| Q-006 | Flow A4 of testErrorResponse has no test. Should it have one? | testErrorResponse |
| Q-007 | `onError` receives the original value, and `remote` keeps the address, headers and body of another service ([`src/types/client.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/client.ts#L4)). They can hold personal data or credentials, and nothing removes them. Who is responsible for cleaning them before they are logged? | answerError, recoverError |
| Q-008 | Who confirms the goals, the priorities, the roles and what is out of scope? The code does not say. | Vision and requirements |
| Q-009 | Is there a limit for the time that rendering or reading an error may add? No benchmark was found. | RNF-008 |
| Q-010 | The names reserved by a problem document are written twice ([`src/core/problem.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/core/problem.ts#L5) and [`src/client/parse.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/client/parse.ts#L4)). Should the server and the client share one list? | answerError, recoverError |

## Resolved in 3.0.3 { #resolved }

| ID | Question | Answer |
| --- | --- | --- |
| Q-001 | Should the description of a catalog entry of status 304 leave the content out? | The content is empty ([`src/openapi/index.ts:81`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/openapi/index.ts#L81)) |
| Q-002 | Should a message function that fails be tolerated in `errorResponses`, as it is when the error is created? | Both use the default message of the status ([`src/openapi/index.ts:94`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/openapi/index.ts#L94)) |
| Q-004 | Is an error of 500 intended for a response with a status above 599? | It is documented as intended ([`src/client/index.ts:46`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/client/index.ts#L46)) and tested ([`test/client.test.mjs:248`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/test/client.test.mjs#L248)) |
| Q-005 | Should the README say which errors with a status from 500 are exposed? | It says so ([`README.md:115`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/README.md#L115)) |
