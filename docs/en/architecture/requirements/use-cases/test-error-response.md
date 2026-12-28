---
title: "UC-010 testErrorResponse()"
description: "Specification of testErrorResponse: check in a test that a response is the expected problem."
---

# UC-010 `testErrorResponse()`

## Use-case information { #use-case-information }

| Attribute | Value |
| --- | --- |
| Identifier | UC-010 |
| Primary actor | API developer |
| Goal | Check in a test that a response is the expected problem. |
| Precondition | A test has a response: of fetch, of supertest, of the `inject` method of a framework or of a Lambda handler. |
| Successful postcondition | The test has the error read from the response, typed when a catalog entry was expected. |
| Failure postcondition | An error named `AssertionError` says what differs, with the actual and the expected values. |
| Entry points | `testing/assertProblem` |
| Requirement | [RF-010](../supplementary-specification.md#functional) |
| Includes | [`recoverError()`](recover-error.md) |

## Specification diagram { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Scrollable UML state diagram of testErrorResponse" tabindex="0" markdown>

![State diagram of testErrorResponse(): from the first turn to each result, with its 5 alternative flows](../../../../assets/diagrams/uc-test-error-response.svg){ width="621" height="762" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-test-error-response.puml)

The thick line is the main flow. A dashed line ends in a failure or leads to one.

## Main flow { #main-flow }

| Step | Actor | http-response-client |
| --- | --- | --- |
| 1 | Gives the response and a status, a catalog entry or members | Reads the status, the headers and the body |
| 2 | | Checks that the body is a problem document |
| 3 | | Compares each expected member |
| 4 | Receives the error | Recovers the error from the response and checks that the entry recognizes it |

## Alternative flows { #alternative-flows }

| ID | Step | Condition | What happens | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The value has no status | Fails: a response was expected | Failure |
| A2 | 2 | The body is not a problem document | Fails, and shows what was received | Failure |
| A3 | 3 | Members differ | Fails with every difference | Failure |
| A4 | 4 | The entry does not recognize the params | Fails, and names the code | Failure |
| A5 | 1 | The body was already read | Fails with an ordinary error that says so | Failure |

## Business rules { #business-rules }

| ID | Rule |
| --- | --- |
| [RN-011](../supplementary-specification.md#business-rules) | A factory fixes the code and the status of its errors, and recognizes an error by its code, its status and its params. |
| [RN-012](../supplementary-specification.md#business-rules) | The client takes the status from the response, never from its body. |

## Open questions { #open-questions }

- [Q-006](../../verification/open-questions.md#open): Flow A4 of testErrorResponse has no test. Should it have one?

## References { #references }

- [Testing](../../../guides/testing.md)
- [Realization](../../software/use-case-realizations.md#uc-010): the code that carries it out
- [Tests](../../verification/traceability-matrix.md#uc-010): what checks each flow
