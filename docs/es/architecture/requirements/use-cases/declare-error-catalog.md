---
title: "UC-001 declareErrorCatalog()"
description: "Especificación de declareErrorCatalog: declarar una vez los errores de una aplicación."
---

# UC-001 `declareErrorCatalog()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-001 |
| Actor principal | Desarrollador de la API |
| Objetivo | Declarar los errores de una aplicación una sola vez, para el servidor y sus clientes. |
| Precondición | La aplicación necesita errores con un código propio. |
| Postcondición de éxito | Un catálogo inmutable contiene una factoría por cada código. Cada factoría crea su error y lo reconoce. |
| Postcondición de fallo | Un `TypeError` nombra el código cuya definición no es válida. No existe ningún catálogo. |
| Puntos de entrada | `defineErrors` |
| Requisito | [RF-001](../supplementary-specification.md#functional) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de declareErrorCatalog, desplazable" tabindex="0" markdown>

![Diagrama de estados de declareErrorCatalog(): del primer turno a cada resultado, con sus 3 flujos alternativos](../../../../assets/diagrams/uc-declare-error-catalog-es.svg){ width="580" height="584" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-declare-error-catalog-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Declara cada código con un estado, un mensaje y miembros opcionales | Comprueba el estado, el mensaje y la función de comprobación de cada definición |
| 2 | | Aplica el tipo de problema del catálogo a las definiciones que no tienen uno propio |
| 3 | | Devuelve el catálogo inmutable, con una factoría por cada código |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El estado no es un entero de 300 a 599 | Rechaza la definición | Fallo |
| A2 | 1 | El mensaje no es un texto ni una función, o la comprobación no es una función | Rechaza la definición | Fallo |
| A3 | 1 | El parámetro de una función de mensaje tiene un valor por defecto | Rechaza la definición | Fallo |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-001](../supplementary-specification.md#business-rules) | El estado de un error es un entero de 300 a 599. Cualquier otro valor se convierte en 500, y se rechaza en un catálogo. |
| [RN-003](../supplementary-specification.md#business-rules) | Los errores de un catálogo están expuestos sea cual sea su estado, salvo que uno se cree con `expose: false`. |
| [RN-011](../supplementary-specification.md#business-rules) | Una factoría fija el código y el estado de sus errores, y reconoce un error por su código, su estado y sus params. |

## Referencias { #references }

- [Catálogo de errores](../../../guides/error-catalog.md)
- [Realización](../../software/use-case-realizations.md#uc-001): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-001): qué comprueba cada flujo
