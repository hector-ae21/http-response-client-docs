---
title: "UC-008 recoverError()"
description: "Especificación de recoverError: convertir una respuesta fallida en el error que lanzó el servidor."
---

# UC-008 `recoverError()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-008 |
| Actor principal | Desarrollador del cliente |
| Objetivo | Convertir de nuevo una respuesta fallida en el error que lanzó el servidor. |
| Precondición | Ha llegado una respuesta. Para `errorFromResponse`, su cuerpo ya se ha leído. |
| Postcondición de éxito | Un error de la clase del estado, con la respuesta en `remote`. `ensureOk` lo lanza; las otras funciones lo devuelven. |
| Postcondición de fallo | El cuerpo no dice nada: el error solo tiene su estado y el mensaje por defecto. |
| Puntos de entrada | `client/ensureOk`, `client/parseError`, `client/errorFromResponse`, `validation/validationIssues`, `isHttpError` |
| Requisito | [RF-008](../supplementary-specification.md#functional) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de recoverError, desplazable" tabindex="0" markdown>

![Diagrama de estados de recoverError(): del primer turno a cada resultado, con sus 5 flujos alternativos](../../../../assets/diagrams/uc-recover-error-es.svg){ width="613" height="763" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-recover-error-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Da la respuesta | Comprueba que el estado es 400 o superior |
| 2 | | Lee el cuerpo hasta el límite |
| 3 | | Lee del cuerpo los miembros que conoce y comprueba el tipo de cada uno |
| 4 | | Crea el error según el estado de la respuesta, diga lo que diga el cuerpo, y guarda la respuesta con él |
| 5 | Reconoce el error con su catálogo, su clase o su estado | Compara el código, el estado y los params |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El estado es inferior a 400 | No da ningún error y deja el cuerpo sin leer | Éxito |
| A2 | 2 | El cuerpo supera el límite, 1 MiB por defecto | Lo corta, cancela el resto y no lo interpreta | Sigue en el paso 4 |
| A3 | 2 | El cuerpo ya se había leído, falla o tiene una estructura desconocida | Usa el mensaje por defecto del estado | Sigue en el paso 4 |
| A4 | 5 | El error enumera problemas de validación | `validationIssues` da los que tienen un texto y un puntero | Éxito |
| A5 | 4 | El estado es superior a 599 | Crea un `HttpError` oculto de estado 500, sin la clase de un estado; `remote` conserva el estado recibido | Sigue en el paso 5 |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-011](../supplementary-specification.md#business-rules) | Una factoría fija el código y el estado de sus errores, y reconoce un error por su código, su estado y sus params. |
| [RN-012](../supplementary-specification.md#business-rules) | El cliente toma el estado de la respuesta, nunca de su cuerpo. |
| [RN-013](../supplementary-specification.md#business-rules) | El cliente lee un cuerpo hasta un límite, 1 MiB por defecto. |
| [RN-016](../supplementary-specification.md#business-rules) | El cliente descarta los nombres que podrían alterar un prototipo y todo lo que esté anidado a más de 64 niveles. |

## Preguntas abiertas { #open-questions }

- [Q-007](../../verification/open-questions.md#open): `onError` recibe el valor original, y `remote` conserva la dirección, las cabeceras y el cuerpo de otro servicio ([`src/types/client.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/client.ts#L4)). Pueden contener datos personales o credenciales, y nada los elimina. ¿Quién es responsable de limpiarlos antes de registrarlos?
- [Q-010](../../verification/open-questions.md#open): Los nombres reservados por un documento de problema están escritos dos veces ([`src/core/problem.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/core/problem.ts#L5) y [`src/client/parse.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/client/parse.ts#L4)). ¿Deberían compartir una lista el servidor y el cliente?

## Referencias { #references }

- [Recuperación en el cliente](../../behavior/recovery-on-the-client.md)
- [Cliente](../../../reference/client.md)
- [Realización](../../software/use-case-realizations.md#uc-008): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-008): qué comprueba cada flujo
