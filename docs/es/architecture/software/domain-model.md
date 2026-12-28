---
title: "Modelo de dominio"
description: "Los conceptos de http-response-client: el error, el catálogo, el documento de problema y la respuesta remota."
---

# Modelo de dominio

Todo en el paquete crea un `HttpError`, convierte algo en uno o describe uno.

<div class="site-diagram" role="region" aria-label="Diagrama de clases UML desplazable" tabindex="0" markdown>

![Diagrama de clases en el que un catálogo contiene factorías, cada una con una definición, que crean HttpError, que puede guardar una respuesta remota y problemas de validación y se responde como un error preparado](../../../assets/diagrams/domain-model-es.svg)

</div>

[Abrir el código PlantUML](../../../assets/diagrams/sources/domain-model-es.puml)

Un catálogo contiene una factoría por cada código, y cada factoría tiene su definición. Una
factoría crea errores y los reconoce. `HttpError` es la clase base, con una subclase por cada
uno de 48 estados, que no se dibujan. Un error leído de una respuesta guarda esa respuesta en
`remote`. Las opciones del manejador deciden cómo se prepara la respuesta de un error. No se
guarda nada, y un error no cambia después de crearse.

## Conceptos { #concepts }

| Concepto | Significado | Definido en |
| --- | --- | --- |
| `HttpError` | Error que describe una respuesta HTTP | [`src/core/http-error.ts:48`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/core/http-error.ts#L48) |
| `ProblemDocument` | JSON público de un error, según la RFC 9457 | [`src/types/errors.ts:49`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/errors.ts#L49) |
| `ErrorCatalog` | Errores que una aplicación declara una sola vez | [`src/types/catalog.ts:100`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/catalog.ts#L100) |
| `ErrorDefinition` | Estado, mensaje y miembros opcionales de un código | [`src/types/catalog.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/catalog.ts#L5) |
| `ErrorFactory` | Función que crea y reconoce los errores de un código | [`src/types/catalog.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/catalog.ts#L77) |
| `RemoteResponse` | Lo que respondió otro servicio, guardado por un error leído de ello | [`src/types/client.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/client.ts#L4) |
| `RenderedError` | Estado, cabeceras y cuerpo, listos para escribirse | [`src/types/handler.ts:80`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/handler.ts#L80) |
| `ErrorHandlerOptions` | Lo que decide una aplicación sobre sus respuestas de error | [`src/types/handler.ts:58`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/handler.ts#L58) |
| `Translation` | Textos de un error en un idioma | [`src/types/i18n.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/i18n.ts#L5) |
| `ValidationIssue` | Un problema encontrado en los datos de una petición | [`src/types/validation.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/validation.ts#L4) |
| `OpenApiResponse` | Documentación de los errores de un estado | [`src/types/openapi.ts:34`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/openapi.ts#L34) |

Las [reglas de negocio](../requirements/supplementary-specification.md#business-rules) dicen lo que se cumple siempre en ellos.

## Tres grupos de miembros { #three-groups-of-members }

| Miembros de un error | Quién puede leerlos |
| --- | --- |
| `status`, `code`, `type`, `title`, `instance`, `headers` | El consumidor de la API, siempre |
| `message`, `details`, `params`, `extensions` | El consumidor de la API, solo cuando el error está expuesto |
| `cause`, `stack`, `remote` | Solo tu propio código. Los formatos incluidos nunca los envían |

[Reglas de exposición](../../reference/exposing-rules.md) dice cuándo está expuesto un error.

## Invariantes { #invariants }

- El estado de un error es un entero de 300 a 599. Cualquier otro valor se convierte en 500.
- `statusCode` siempre es igual a `status`.
- Los nombres de `headers` están en minúsculas.
- Solo un error leído de una respuesta tiene `remote`. No es enumerable, así que copiar el error
  con el operador de propagación o convertirlo en JSON no lo incluye.
- Una factoría fija el `code` y el `status` de sus errores.
- `is` compara el código, el estado y la estructura de los params. Acepta un error creado aquí,
  por otra copia del paquete o leído de una respuesta.
- `toJSON` da el documento de problema, así que `JSON.stringify(error)` solo muestra la parte
  pública.
- Un estado sin clase, como 306, da un `HttpError` sin más.

## Siguiente { #next }

- [Vida de un error](../behavior/life-of-an-error.md): de un valor lanzado a un `RenderedError`.
- [Errores](../../reference/errors.md) y [Documento de problema](../../reference/problem-document.md):
  todos los miembros, uno a uno.
