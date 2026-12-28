---
title: "UC-009 describeErrorResponses()"
description: "Especificación de describeErrorResponses: documentar en OpenAPI las respuestas de error."
---

# UC-009 `describeErrorResponses()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-009 |
| Actor principal | Desarrollador de la API |
| Objetivo | Documentar las respuestas de error de una API en su documento OpenAPI. |
| Precondición | La aplicación tiene un catálogo. Consulta [`declareErrorCatalog()`](declare-error-catalog.md). |
| Postcondición de éxito | Una respuesta por cada estado, con un ejemplo por cada código, para OpenAPI 3.0 o 3.1. |
| Postcondición de fallo | No se ha encontrado ninguna en el código: un mensaje que no se puede construir se sustituye por el mensaje por defecto. |
| Puntos de entrada | `openapi/errorResponses`, `openapi/problemSchema`, `openapi/components` |
| Requisito | [RF-009](../supplementary-specification.md#functional) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de describeErrorResponses, desplazable" tabindex="0" markdown>

![Diagrama de estados de describeErrorResponses(): del primer turno a cada resultado, con sus 5 flujos alternativos](../../../../assets/diagrams/uc-describe-error-responses-es.svg){ width="654" height="847" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-describe-error-responses-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Da el catálogo, o algunas de sus entradas | Agrupa las entradas por estado |
| 2 | | Escribe un ejemplo por cada código, con su mensaje, su título y su tipo |
| 3 | Añade a su documento las respuestas y, si se hace referencia a él, el esquema compartido | Devuelve las respuestas |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El mensaje se construye con params y no se dan params de ejemplo | Usa el mensaje por defecto del estado | Sigue en el paso 2 |
| A2 | 2 | La opción de validación está activada | Añade la respuesta de una validación fallida, con 422 o 400 | Sigue en el paso 3 |
| A3 | 2 | La función de mensaje falla con los params de ejemplo, o no da un texto | Usa el mensaje por defecto del estado | Sigue en el paso 2 |
| A4 | 1 | El documento es de OpenAPI 3.0 | Escribe los ejemplos del esquema en la forma de esa versión | Sigue en el paso 2 |
| A5 | 2 | El estado no tiene cuerpo: 304 | Documenta la respuesta con un contenido vacío y sin ejemplo | Sigue en el paso 2 |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-010](../supplementary-specification.md#business-rules) | Una respuesta 304 no tiene cuerpo, y se documenta sin contenido. |
| [RN-011](../supplementary-specification.md#business-rules) | Una factoría fija el código y el estado de sus errores, y reconoce un error por su código, su estado y sus params. |

## Referencias { #references }

- [OpenAPI](../../../guides/openapi.md)
- [Realización](../../software/use-case-realizations.md#uc-009): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-009): qué comprueba cada flujo
