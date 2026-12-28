---
title: "UC-006 validateRequest()"
description: "Especificación de validateRequest: validar los datos de una petición y enumerar cada problema."
---

# UC-006 `validateRequest()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-006 |
| Actor principal | Desarrollador de la API |
| Objetivo | Obtener los datos tipados de la petición, o un error que enumera cada problema. |
| Precondición | El desarrollador de la API tiene un esquema que sigue Standard Schema. |
| Postcondición de éxito | El valor tipado que da el esquema. |
| Postcondición de fallo | Un error 422, o 400 cuando se pide, que enumera cada problema con el lugar de su valor. |
| Puntos de entrada | `validation/validate`, `validation/validateSync`, `validation/validationError` |
| Requisito | [RF-006](../supplementary-specification.md#functional) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de validateRequest, desplazable" tabindex="0" markdown>

![Diagrama de estados de validateRequest(): del primer turno a cada resultado, con sus 5 flujos alternativos](../../../../assets/diagrams/uc-validate-request-es.svg){ width="735" height="523" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-validate-request-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Da un esquema y los datos de la petición | Ejecuta el esquema |
| 2 | Recibe el valor tipado | Devuelve el valor que da el esquema |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El esquema encuentra problemas | Lanza un error cuyo miembro `errors` enumera cada problema | Fallo |
| A2 | 1 | `validateSync` recibe un esquema asíncrono | Lanza un `TypeError` que nombra `validate` | Fallo |
| A3 | 1 | Hay más problemas que el máximo | Enumera los primeros, 100 por defecto | Sigue como A1 |
| A4 | 1 | El propio esquema falla | Deja que el fallo llegue a la aplicación | Fallo |
| A5 | 1 | La aplicación encuentra los problemas sin un esquema | Construye el mismo error con `validationError` | Sigue como A1 |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-014](../supplementary-specification.md#business-rules) | Un error de validación es un 422, o un 400 cuando se pide. Enumera hasta 100 problemas por defecto, con textos de hasta 500 caracteres. |

## Preguntas abiertas { #open-questions }

- [Q-003](../../verification/open-questions.md#open): Una validación fallida tiene el código `VALIDATION` en Elysia ([`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/elysia/index.ts#L77)) y `VALIDATION_FAILED` en `validate` ([`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/validation/error.ts#L36)). `LibraryErrorCode` solo incluye el segundo ([`src/types/i18n.ts:35`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/i18n.ts#L35)), así que unos textos tipados con un catálogo no pueden contener el primero. ¿Deberían ser un solo código?

## Referencias { #references }

- [Validación](../../../guides/validation.md)
- [Realización](../../software/use-case-realizations.md#uc-006): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-006): qué comprueba cada flujo
