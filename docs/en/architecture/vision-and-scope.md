---
title: "Vision and scope"
description: "The problem http-response-client solves, its features, what it leaves out and its constraints."
---

# Vision and scope

## Problem { #problem }

| Element | Statement |
| --- | --- |
| The problem | An API describes its errors twice: once where they are thrown, and again where they are read. |
| It affects | Whoever writes an API, and whoever writes the code that calls it. |
| Its impact | The two sides drift apart, each framework answers in its own shape, and an internal message can reach the caller. |
| A solution would | Declare each error once, answer in one documented shape, send only what is public and give the caller the same typed error. |

## Position { #position }

http-response-client is a library, not a service. On the server, an adapter plugs
into the error hook of your framework. On the client, a function reads a response
that you already have. Both use the same errors.

## Features { #features }

| Feature | Entry point | Use cases |
| --- | --- | --- |
| One class for each status code, and typed catalogs | Root | [UC-01](actors-and-use-cases.md#uc-01), [UC-02](actors-and-use-cases.md#uc-02) |
| The same answer in twelve frameworks and runtimes | One for each [adapter](../frameworks/index.md) | [UC-03](actors-and-use-cases.md#uc-03) |
| Errors recovered from a response of fetch, axios or another client | `/client` | [UC-04](actors-and-use-cases.md#uc-04) |
| Errors passed from one service to the next | Root and `/client` | [UC-05](actors-and-use-cases.md#uc-05) |
| Validation with any Standard Schema | `/validation` | [UC-06](actors-and-use-cases.md#uc-06) |
| OpenAPI responses built from a catalog | `/openapi` | [UC-07](actors-and-use-cases.md#uc-07) |
| An assertion for problem documents | `/testing` | [UC-08](actors-and-use-cases.md#uc-08) |
| Errors of Prisma Client as HTTP errors | `/prisma` | [UC-03](actors-and-use-cases.md#uc-03) |
| Texts in the language of the request | `/i18n` | [UC-03](actors-and-use-cases.md#uc-03) |

## What is left out { #what-is-left-out }

- **Sending requests.** The client reads a response. It does not call `fetch`, retry
  or set a timeout.
- **Logging.** The `onError` option gives you the error. Where it goes is your
  choice. See [Logging](../guides/logging.md).
- **Access control.** `Unauthorized` and `Forbidden` describe a decision that your
  code has made.
- **Successful responses.** Statuses below 300 are not errors, and the package has
  nothing for them.
- **GraphQL and RPC in NestJS.** The filter leaves those errors to Nest. See
  [NestJS](../frameworks/nestjs.md).

## Constraints { #constraints }

| Constraint | Source |
| --- | --- |
| Node.js 20 or later | [`package.json`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/package.json) |
| No runtime dependencies; the packages of NestJS are optional peers | [`package.json`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/package.json) |
| The root and `/client` can be bundled for a browser | [`test/bundle.test.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/test/bundle.test.mjs) |
| `import` and `require` both work | [`test/package.test.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/test/package.test.mjs) |
| The default answer follows [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) | [`src/core/problem.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/core/problem.ts) |

The versions of each framework are in [Compatibility](../releases/compatibility.md).
