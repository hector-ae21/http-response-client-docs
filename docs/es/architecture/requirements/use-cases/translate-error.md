---
title: "UC-005 translateError()"
description: "Especificación de translateError: responder a un error en un idioma que acepte el consumidor."
---

# UC-005 `translateError()`

## Información del caso de uso { #use-case-information }

| Atributo | Valor |
| --- | --- |
| Identificador | UC-005 |
| Actor principal | Desarrollador de la API |
| Objetivo | Responder a cada error en un idioma que acepte el consumidor. |
| Precondición | La aplicación tiene los textos de sus errores en más de un idioma. |
| Postcondición de éxito | El detalle o el título está en uno de los idiomas disponibles, y la respuesta nombra ese idioma. |
| Postcondición de fallo | La respuesta conserva los textos originales. |
| Puntos de entrada | `i18n/translator` |
| Requisito | [RF-005](../supplementary-specification.md#functional) |
| Extiende | [`answerError()`](answer-error.md) |

## Diagrama de la especificación { #specification-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML de translateError, desplazable" tabindex="0" markdown>

![Diagrama de estados de translateError(): del primer turno a cada resultado, con sus 4 flujos alternativos](../../../../assets/diagrams/uc-translate-error-es.svg){ width="550" height="831" }

</div>

[Abrir el código PlantUML](../../../../assets/diagrams/sources/uc-translate-error-es.puml)

La línea gruesa es el flujo principal. Una línea discontinua acaba en un fallo o lleva a él.

## Flujo principal { #main-flow }

| Paso | Actor | http-response-client |
| --- | --- | --- |
| 1 | Da los textos de cada idioma, y uno de reserva, a la opción `translate` | Los guarda para cada error que responde |
| 2 | | Cuando una petición falla, elige el idioma disponible que prefiere el consumidor |
| 3 | | Busca los textos por código de aplicación y después por estado |
| 4 | | Pone los textos y su idioma en la respuesta, e indica que varía según los idiomas aceptados |

## Flujos alternativos { #alternative-flows }

| ID | Paso | Condición | Qué ocurre | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | No se acepta ninguno de los idiomas disponibles | Usa el idioma de reserva | Sigue en el paso 3 |
| A2 | 3 | Ni el idioma elegido ni el de reserva tienen un texto | Conserva los textos originales | Fallo |
| A3 | 3 | La función de un texto falla | Omite ese texto y prueba el siguiente | Sigue en el paso 3 |
| A4 | 3 | El error está oculto | Busca los textos solo por estado, sin params | Sigue en el paso 4 |

## Reglas de negocio { #business-rules }

| ID | Regla |
| --- | --- |
| [RN-004](../supplementary-specification.md#business-rules) | Un error oculto envía el mensaje por defecto de su estado, sin details, params ni extensions. Su código, tipo, título, instancia y cabeceras se envían siempre. |
| [RN-009](../supplementary-specification.md#business-rules) | Una opción que falla nunca impide la respuesta. |

## Preguntas abiertas { #open-questions }

- [Q-003](../../verification/open-questions.md#open): Una validación fallida tiene el código `VALIDATION` en Elysia ([`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/elysia/index.ts#L77)) y `VALIDATION_FAILED` en `validate` ([`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/validation/error.ts#L36)). `LibraryErrorCode` solo incluye el segundo ([`src/types/i18n.ts:35`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/i18n.ts#L35)), así que unos textos tipados con un catálogo no pueden contener el primero. ¿Deberían ser un solo código?

## Referencias { #references }

- [Traducciones](../../../guides/translations.md)
- [Realización](../../software/use-case-realizations.md#uc-005): el código que lo lleva a cabo
- [Pruebas](../../verification/traceability-matrix.md#uc-005): qué comprueba cada flujo
