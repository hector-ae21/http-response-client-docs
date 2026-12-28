---
title: "UC-008 recoverError()"
description: "Specification of recoverError: turn a failed response back into the error that the server threw."
---

# UC-008 `recoverError()`

## Use-case information { #use-case-information }

| Attribute | Value |
| --- | --- |
| Identifier | UC-008 |
| Primary actor | Client developer |
| Goal | Turn a failed response back into the error that the server threw. |
| Precondition | A response arrived. For `errorFromResponse`, its body was already read. |
| Successful postcondition | An error of the class of the status, with the response in `remote`. `ensureOk` throws it; the other functions return it. |
| Failure postcondition | The body tells nothing: the error has only its status and the default message. |
| Entry points | `client/ensureOk`, `client/parseError`, `client/errorFromResponse`, `validation/validationIssues`, `isHttpError` |
| Requirement | [RF-008](../supplementary-specification.md#functional) |

## Specification diagram { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Scrollable UML state diagram of recoverError" tabindex="0" markdown>

![State diagram of recoverError(): from the first turn to each result, with its 5 alternative flows](../../../../assets/diagrams/uc-recover-error.svg){ width="566" height="761" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-recover-error.puml)

The thick line is the main flow. A dashed line ends in a failure or leads to one.

## Main flow { #main-flow }

| Step | Actor | http-response-client |
| --- | --- | --- |
| 1 | Gives the response | Checks that the status is 400 or above |
| 2 | | Reads the body up to the limit |
| 3 | | Reads the members it knows from the body, and checks the type of each one |
| 4 | | Creates the error by the status of the response, whatever the body says, and keeps the response with it |
| 5 | Recognizes the error with its catalog, its class or its status | Compares the code, the status and the params |

## Alternative flows { #alternative-flows }

| ID | Step | Condition | What happens | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The status is below 400 | Gives no error and leaves the body unread | Success |
| A2 | 2 | The body is larger than the limit, 1 MiB by default | Cuts it, cancels the rest and does not interpret it | Continues at step 4 |
| A3 | 2 | The body was already read, fails or has an unknown shape | Uses the default message of the status | Continues at step 4 |
| A4 | 5 | The error lists validation problems | `validationIssues` gives those with a text and a pointer | Success |
| A5 | 4 | The status is above 599 | Creates a hidden `HttpError` of status 500, without the class of a status; `remote` keeps the status received | Continues at step 5 |

## Business rules { #business-rules }

| ID | Rule |
| --- | --- |
| [RN-011](../supplementary-specification.md#business-rules) | A factory fixes the code and the status of its errors, and recognizes an error by its code, its status and its params. |
| [RN-012](../supplementary-specification.md#business-rules) | The client takes the status from the response, never from its body. |
| [RN-013](../supplementary-specification.md#business-rules) | The client reads a body up to a limit, 1 MiB by default. |
| [RN-016](../supplementary-specification.md#business-rules) | The client drops the names that could alter a prototype, and anything nested deeper than 64 levels. |

## Open questions { #open-questions }

- [Q-007](../../verification/open-questions.md#open): `onError` receives the original value, and `remote` keeps the address, headers and body of another service ([`src/types/client.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/client.ts#L4)). They can hold personal data or credentials, and nothing removes them. Who is responsible for cleaning them before they are logged?
- [Q-010](../../verification/open-questions.md#open): The names reserved by a problem document are written twice ([`src/core/problem.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/core/problem.ts#L5) and [`src/client/parse.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/client/parse.ts#L4)). Should the server and the client share one list?

## References { #references }

- [Recovery on the client](../../behavior/recovery-on-the-client.md)
- [Client](../../../reference/client.md)
- [Realization](../../software/use-case-realizations.md#uc-008): the code that carries it out
- [Tests](../../verification/traceability-matrix.md#uc-008): what checks each flow
