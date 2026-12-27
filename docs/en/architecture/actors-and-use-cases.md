---
title: "Actors and use cases"
description: "The four roles around http-response-client and the eight use cases that answer their goals."
---

# Actors and use cases

A role is not a person. In a small team, one person can have all of them.

## Actors { #actors }

| Actor | Goal |
| --- | --- |
| API developer | Throw an error where it happens and have the right response sent |
| Client developer | Know which error came back, with its data typed |
| API caller | Receive one documented shape. It is the program that sends the request |
| Operator | Find the cause of a failure that the response hides |

## Diagram { #diagram }

<div class="site-diagram" role="region" aria-label="Scrollable UML use-case diagram" tabindex="0" markdown>

![Use-case diagram where the API developer declares a catalog, throws, validates, describes, tests and forwards errors, the client developer recovers them, and the API caller and the operator take part in the answer](../../assets/diagrams/use-cases.svg)

</div>

[Open the PlantUML source](../../assets/diagrams/sources/use-cases.puml)

The API developer starts six use cases: UC-01, UC-02, UC-05, UC-06, UC-07 and UC-08.
The client developer starts UC-04. The API caller starts UC-03 with a request, and the
operator receives its report. Forwarding an error and testing a response both include
recovering one, because each reads an error from a response.

The library has no users or permissions. Who may cause each error is decided by the
access control of your application.

## UC-01 Declare a catalog { #uc-01 }

| Attribute | Value |
| --- | --- |
| Actor | API developer. The client developer can import the same file |
| Entry point | `defineErrors`, from the root |
| Starts when | The application needs errors with a code of its own |
| Result | One factory for each code, which creates its error and recognizes it |
| If it fails | An invalid definition throws a `TypeError` when it is declared, not when it is used |
| Guide | [Error catalog](../guides/error-catalog.md) |

## UC-02 Throw an error { #uc-02 }

| Attribute | Value |
| --- | --- |
| Actor | API developer |
| Entry point | A factory of the catalog, a class such as `NotFound`, or `createError` |
| Starts when | A request cannot be fulfilled |
| Result | An `HttpError` with its status, message, headers and options |
| If it fails | A status outside 300 to 599 becomes 500 |
| Guide | [First error](../getting-started/first-error.md) |

## UC-03 Answer with a problem { #uc-03 }

| Attribute | Value |
| --- | --- |
| Actor | API caller. The operator receives the report |
| Entry point | The handler or wrapper of each [adapter](../frameworks/index.md) |
| Starts when | A route throws any value, or no route matches and the adapter handles that |
| Result | One response with the public part of the error, and one call to `onError` with the original value |
| If it fails | A `map` or `format` option that fails gives a hidden 500 |
| Details | [Life of an error](life-of-an-error.md) |

## UC-04 Recover an error { #uc-04 }

| Attribute | Value |
| --- | --- |
| Actor | Client developer |
| Entry point | `ensureOk`, `parseError` or `errorFromResponse`, from `/client` |
| Starts when | A response has arrived |
| Result | An error of the class of the status, with the response in `remote`. Below 400 there is no error |
| If it fails | A body that cannot be read or understood gives the default message of the status |
| Details | [Recovery on the client](recovery-on-the-client.md) |

## UC-05 Forward an error { #uc-05 }

| Attribute | Value |
| --- | --- |
| Actor | API developer of a service that calls another one |
| Entry point | `forward`, from the root or `/client` |
| Starts when | The error of the other service is also the answer for your caller |
| Result | A clean copy of a 4xx error, with only `retry-after` of its headers |
| If it fails | Any other status gives a hidden 502. So does a 401 or a 407 that is not listed in `only` |
| Guide | [Forwarding between services](../guides/forwarding.md) |

## UC-06 Validate a request { #uc-06 }

| Attribute | Value |
| --- | --- |
| Actor | API developer |
| Entry point | `validate` or `validateSync`, from `/validation` |
| Starts when | A request carries data that a schema describes |
| Result | The typed value that the schema gives |
| If it fails | A 422 error, or a 400 one, that lists each problem with a JSON Pointer |
| Guide | [Validation](../guides/validation.md) |

## UC-07 Describe the errors in OpenAPI { #uc-07 }

| Attribute | Value |
| --- | --- |
| Actor | API developer |
| Entry point | `errorResponses`, `problemSchema` and `components`, from `/openapi` |
| Starts when | The API has an OpenAPI document |
| Result | One response for each status, with one example for each code |
| If it fails | A message that needs params, without example params, shows the default message of its status |
| Guide | [OpenAPI](../guides/openapi.md) |

## UC-08 Test a response { #uc-08 }

| Attribute | Value |
| --- | --- |
| Actor | API developer |
| Entry point | `assertProblem`, from `/testing` |
| Starts when | A test has the response of a route |
| Result | The error read from the response, typed when a catalog entry was expected |
| If it fails | It throws an error named `AssertionError` that says what differs |
| Guide | [Testing](../guides/testing.md) |
