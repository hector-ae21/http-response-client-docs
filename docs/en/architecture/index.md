---
title: "Architecture"
description: "How http-response-client is built: its parts, the path of an error, its trust boundaries and the decisions behind it."
---

# Architecture

These pages explain how http-response-client `3.x` turns a thrown value into a
response, and that response back into an error. They describe version `3.0.1` and
were written from its code and its tests. Links to the code open the files of that
version.

You do not need them to use the package. To start, read
[First error](../getting-started/first-error.md).

## Where to start { #where-to-start }

| If you want to | Read |
| --- | --- |
| Decide whether the package fits | [Vision and scope](vision-and-scope.md), then [Verification and limits](verification-and-limits.md) |
| Know who does what with it | [Actors and use cases](actors-and-use-cases.md) |
| Review what a response can reveal | [Life of an error](life-of-an-error.md) and [Trust and data flow](trust-and-data-flow.md) |
| Change the code or write an adapter | [Components](components.md), [Domain model](domain-model.md) and [Decisions](decisions.md) |
| Check how a version reaches npm | [Package and release](package-and-release.md) |

## The pages { #the-pages }

| Page | Purpose |
| --- | --- |
| [Vision and scope](vision-and-scope.md) | State the problem, the features and what is left out. |
| [Actors and use cases](actors-and-use-cases.md) | Name each role and specify the eight things they do. |
| [Components](components.md) | Give the job of each folder and the rules between them. |
| [Domain model](domain-model.md) | Define the error, the catalog, the document and the remote response. |
| [Life of an error](life-of-an-error.md) | Follow a thrown value to the response, and decide what is hidden. |
| [Recovery on the client](recovery-on-the-client.md) | Follow a response back to an error, with its limits. |
| [Trust and data flow](trust-and-data-flow.md) | Say what crosses each boundary and what is checked there. |
| [Package and release](package-and-release.md) | Show the two builds and the path of a version to npm. |
| [Decisions](decisions.md) | Record what was decided, what follows and the evidence. |
| [Verification and limits](verification-and-limits.md) | Say which tests cover what, and what no test covers. |

## Properties that hold everywhere { #properties-that-hold-everywhere }

- Every adapter builds its response with the same function,
  [`src/core/render.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/core/render.ts).
- A value that is not recognized as an HTTP error is answered as a 500 that says
  nothing about it.
- The built-in formats never send a stack or a cause.
- An error received from another service is answered as a 502, unless your code
  passes it to `forward`.
- An option that fails does not stop the answer.
- The package makes no network request, stores nothing and has no runtime
  dependencies.

## Diagrams { #diagrams }

Each diagram is drawn from a PlantUML source kept with this site, and the page says
the same in text. On a phone, tap a diagram to open it at full size.
