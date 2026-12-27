---
title: "Domain model"
description: "The concepts of http-response-client: the error, the catalog, the problem document and the remote response."
---

# Domain model

Everything in the package creates an `HttpError`, converts something into one, or
describes one.

<div class="site-diagram" role="region" aria-label="Scrollable UML class diagram" tabindex="0" markdown>

![Class diagram where a catalog contains factories, each with a definition, that create and recognize HttpError, which has one subclass for each status, may hold the remote response it was read from and is rendered as a problem document](../../assets/diagrams/domain-model.svg)

</div>

[Open the PlantUML source](../../assets/diagrams/sources/domain-model.puml)

A catalog contains one factory for each code, and each factory has its definition. A
factory creates errors and recognizes them. `HttpError` is the base class, with one
subclass for each status. An error read from a response holds that response in `remote`.
A rendered error points to the error behind it and, by default, its body is a problem
document.

## Concepts { #concepts }

| Concept | Meaning | Defined in |
| --- | --- | --- |
| `HttpError` | An error that describes an HTTP response | [`src/core/http-error.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/core/http-error.ts) |
| `StatusError` | The class of one status, exported with a name of its own, such as `NotFound` | [`src/core/error-class.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/core/error-class.ts) |
| `ErrorCatalog` | The errors of an application, declared once | [`src/core/catalog.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/core/catalog.ts) |
| `ErrorDefinition` | Status, message and optional members of one code | [`src/types/catalog.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/types/catalog.ts) |
| `ErrorFactory` | The function of one code, with its `is` method | [`src/types/catalog.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/types/catalog.ts) |
| `ProblemDocument` | The public JSON of an error, as in RFC 9457 | [`src/core/problem.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/core/problem.ts) |
| `RemoteResponse` | What another service answered | [`src/types/client.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/types/client.ts) |
| `RenderedError` | Status, headers and body, ready to be written | [`src/types/handler.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/types/handler.ts) |

## Three groups of members { #three-groups-of-members }

| Members of an error | Who can read them |
| --- | --- |
| `status`, `code`, `type`, `title`, `instance`, `headers` | The API caller, always |
| `message`, `details`, `params`, `extensions` | The API caller, only when the error is exposed |
| `cause`, `stack`, `remote` | Only your own code. The built-in formats never send them |

[Exposing rules](../reference/exposing-rules.md) says when an error is exposed.

## Invariants { #invariants }

- The status of an error is an integer from 300 to 599. Any other value becomes 500.
- `statusCode` always equals `status`.
- The names of `headers` are in lower case.
- Only an error read from a response has `remote`. It is not enumerable, so spreading or
  serializing the error does not copy it.
- A factory fixes the `code` and the `status` of its errors.
- `is` compares the code, the status and the shape of the params. It accepts an error
  created here, by another copy of the package or read from a response.
- `toJSON` gives the problem document, so `JSON.stringify(error)` shows only the public
  part.
- A status without a class, such as 306, gives a plain `HttpError`.

## Next { #next }

- [Life of an error](life-of-an-error.md): from a thrown value to a `RenderedError`.
- [Errors](../reference/errors.md) and [Problem document](../reference/problem-document.md):
  every member, one by one.
