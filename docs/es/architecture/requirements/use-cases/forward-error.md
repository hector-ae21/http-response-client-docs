---
title: "UC-007 forwardError()"
description: "Especificación de forwardError: pasar al consumidor propio un error de otro servicio."
---

# UC-007 `forwardError()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-007 |
| Actor principal | Desarrollador de la API |
| Objetivo | Pasar un error de otro servicio al consumidor propio, sin sus partes privadas. |
| Precondición | La aplicación llamó a otro servicio y tiene su error, normalmente obtenido con [`recoverError()`](recover-error.md). |
| Postcondición de éxito | Un error nuevo con el mismo estado y los mismos miembros públicos. De la otra respuesta solo conserva cuándo reintentar. |
| Postcondición de fallo | Un error que se responde como un 502 oculto, o como cualquier otro valor lanzado. |
| Puntos de entrada | `forward` |
| Requisito | [RF-007](../supplementary-specification.md#functional) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de forwardError, desplazable" tabindex="0" markdown>

![Diagrama de estados de forwardError(): del primer turno a cada resultado, con sus 4 flujos alternativos](../../../../assets/diagrams/uc-forward-error-es.svg){ width="562" height="599" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-forward-error-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Da el error atrapado y, si quiere, la lista de lo que puede pasar | Comprueba que vino de la respuesta de otro servicio |
| 2 | | Comprueba que su estado es 4xx y puede pasar |
| 3 | Lanza el error devuelto | Devuelve una copia, con el error recibido como causa |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El valor no vino de otro servicio | Lo convierte como cualquier valor lanzado | Fallo |
| A2 | 2 | El estado no es 4xx | Devuelve un 502 oculto | Fallo |
| A3 | 2 | El estado es 401 o 407 y no se da una lista | Devuelve un 502 oculto, porque las credenciales rechazadas son las de este servicio | Fallo |
| A4 | 2 | Se da una lista y el error no está en ella | Devuelve un 502 oculto | Fallo |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-006](../supplementary-specification.md#business-rules) | Un error leído de otro servicio se responde con un 502 oculto, salvo que se reenvíe. |
| [RN-007](../supplementary-specification.md#business-rules) | Solo se reenvían los errores 4xx; 401 y 407, únicamente si están en la lista. De las cabeceras recibidas solo se conserva el tiempo de espera. |

## Referencias { #references }

- [Reenvío entre servicios](../../../guides/forwarding.md)
- [Realización](../../software/use-case-realizations.md#uc-007): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-007): qué comprueba cada flujo
