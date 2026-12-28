---
title: "UC-010 testErrorResponse()"
description: "Especificación de testErrorResponse: comprobar en una prueba que una respuesta es el problema esperado."
---

# UC-010 `testErrorResponse()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-010 |
| Actor principal | Desarrollador de la API |
| Objetivo | Comprobar en una prueba que una respuesta es el problema esperado. |
| Precondición | Una prueba tiene una respuesta: de fetch, de supertest, del método `inject` de un framework o de un manejador de Lambda. |
| Postcondición de éxito | La prueba tiene el error leído de la respuesta, tipado cuando se esperaba una entrada del catálogo. |
| Postcondición de fallo | Un error llamado `AssertionError` dice qué difiere, con los valores recibidos y los esperados. |
| Puntos de entrada | `testing/assertProblem` |
| Requisito | [RF-010](../supplementary-specification.md#functional) |
| Incluye | [`recoverError()`](recover-error.md) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de testErrorResponse, desplazable" tabindex="0" markdown>

![Diagrama de estados de testErrorResponse(): del primer turno a cada resultado, con sus 5 flujos alternativos](../../../../assets/diagrams/uc-test-error-response-es.svg){ width="664" height="762" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-test-error-response-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Da la respuesta y un estado, una entrada del catálogo o miembros | Lee el estado, las cabeceras y el cuerpo |
| 2 | | Comprueba que el cuerpo es un documento de problema |
| 3 | | Compara cada miembro esperado |
| 4 | Recibe el error | Recupera el error de la respuesta y comprueba que la entrada lo reconoce |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El valor no tiene estado | Falla: se esperaba una respuesta | Fallo |
| A2 | 2 | El cuerpo no es un documento de problema | Falla y muestra lo recibido | Fallo |
| A3 | 3 | Los miembros difieren | Falla con todas las diferencias | Fallo |
| A4 | 4 | La entrada no reconoce los params | Falla y nombra el código | Fallo |
| A5 | 1 | El cuerpo ya se había leído | Falla con un error corriente que lo dice | Fallo |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-011](../supplementary-specification.md#business-rules) | Una factoría fija el código y el estado de sus errores, y reconoce un error por su código, su estado y sus params. |
| [RN-012](../supplementary-specification.md#business-rules) | El cliente toma el estado de la respuesta, nunca de su cuerpo. |

## Preguntas abiertas { #open-questions }

- [Q-006](../../verification/open-questions.md#open): El flujo A4 de testErrorResponse no tiene ninguna prueba. ¿Debería tenerla?

## Referencias { #references }

- [Pruebas](../../../guides/testing.md)
- [Realización](../../software/use-case-realizations.md#uc-010): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-010): qué comprueba cada flujo
