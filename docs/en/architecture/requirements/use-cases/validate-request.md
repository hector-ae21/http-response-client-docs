---
title: "UC-006 validateRequest()"
description: "Specification of validateRequest: get typed request data, or an error that lists each problem."
---

# UC-006 `validateRequest()`

## Use-case information { #use-case-information }

| Attribute | Value |
| --- | --- |
| Identifier | UC-006 |
| Primary actor | API developer |
| Goal | Get typed request data, or an error that lists each problem. |
| Precondition | The API developer has a schema that follows Standard Schema. |
| Successful postcondition | The typed value that the schema gives. |
| Failure postcondition | An error of 422, or 400 when asked, that lists each problem with the place of its value. |
| Entry points | `validation/validate`, `validation/validateSync`, `validation/validationError` |
| Requirement | [RF-006](../supplementary-specification.md#functional) |

## Specification diagram { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Scrollable UML state diagram of validateRequest" tabindex="0" markdown>

![State diagram of validateRequest(): from the first turn to each result, with its 5 alternative flows](../../../../assets/diagrams/uc-validate-request.svg){ width="693" height="523" }

</div>

[Open the PlantUML source](../../../../assets/diagrams/sources/uc-validate-request.puml)

The thick line is the main flow. A dashed line ends in a failure or leads to one.

## Main flow { #main-flow }

| Step | Actor | http-response-client |
| --- | --- | --- |
| 1 | Gives a schema and the data of the request | Runs the schema |
| 2 | Receives the typed value | Returns the value that the schema gives |

## Alternative flows { #alternative-flows }

| ID | Step | Condition | What happens | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The schema finds problems | Throws an error whose `errors` member lists each problem | Failure |
| A2 | 1 | `validateSync` receives an asynchronous schema | Throws a `TypeError` that names `validate` | Failure |
| A3 | 1 | There are more problems than the maximum | Lists the first ones, 100 by default | Continues as A1 |
| A4 | 1 | The schema itself fails | Lets the failure reach the application | Failure |
| A5 | 1 | The application finds the problems without a schema | Builds the same error with `validationError` | Continues as A1 |

## Business rules { #business-rules }

| ID | Rule |
| --- | --- |
| [RN-014](../supplementary-specification.md#business-rules) | A validation error is a 422, or a 400 when asked. It lists up to 100 problems by default, with texts of up to 500 characters. |

## Open questions { #open-questions }

- [Q-003](../../verification/open-questions.md#open): A failed validation has the code `VALIDATION` in Elysia ([`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/elysia/index.ts#L77)) and `VALIDATION_FAILED` in `validate` ([`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/validation/error.ts#L36)). `LibraryErrorCode` lists only the second ([`src/types/i18n.ts:35`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/i18n.ts#L35)), so texts typed with a catalog cannot hold the first. Should they be one code?

## References { #references }

- [Validation](../../../guides/validation.md)
- [Realization](../../software/use-case-realizations.md#uc-006): the code that carries it out
- [Tests](../../verification/traceability-matrix.md#uc-006): what checks each flow
