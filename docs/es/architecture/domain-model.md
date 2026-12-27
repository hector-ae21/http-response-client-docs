---
title: "Modelo de dominio"
description: "Los conceptos de http-response-client: el error, el catálogo, el documento de problema y la respuesta remota."
---

# Modelo de dominio

Todo en el paquete crea un `HttpError`, convierte algo en uno o describe uno.

<div class="site-diagram" role="region" aria-label="Diagrama de clases UML desplazable" tabindex="0" markdown>

![Diagrama de clases en el que un catálogo contiene factorías, cada una con una definición, que crean y reconocen HttpError, que tiene una subclase por estado, puede guardar la respuesta remota de la que se leyó y se prepara como documento de problema](../../assets/diagrams/domain-model-es.svg)

</div>

[Abrir el código PlantUML](../../assets/diagrams/sources/domain-model-es.puml)

Un catálogo contiene una factoría por cada código, y cada factoría tiene su definición. Una
factoría crea errores y los reconoce. `HttpError` es la clase base, con una subclase por cada
estado. Un error leído de una respuesta guarda esa respuesta en `remote`. Un error preparado
apunta al error del que procede y, por defecto, su cuerpo es un documento de problema.

## Conceptos { #concepts }

| Concepto | Significado | Definido en |
| --- | --- | --- |
| `HttpError` | Un error que describe una respuesta HTTP | [`src/core/http-error.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/core/http-error.ts) |
| `StatusError` | La clase de un estado, exportada con un nombre propio, como `NotFound` | [`src/core/error-class.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/core/error-class.ts) |
| `ErrorCatalog` | Los errores de una aplicación, declarados una vez | [`src/core/catalog.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/core/catalog.ts) |
| `ErrorDefinition` | Estado, mensaje y miembros opcionales de un código | [`src/types/catalog.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/types/catalog.ts) |
| `ErrorFactory` | La función de un código, con su método `is` | [`src/types/catalog.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/types/catalog.ts) |
| `ProblemDocument` | El JSON público de un error, según la RFC 9457 | [`src/core/problem.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/core/problem.ts) |
| `RemoteResponse` | Lo que respondió otro servicio | [`src/types/client.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/types/client.ts) |
| `RenderedError` | Estado, cabeceras y cuerpo, listos para escribirse | [`src/types/handler.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.1/src/types/handler.ts) |

## Tres grupos de miembros { #three-groups-of-members }

| Miembros de un error | Quién puede leerlos |
| --- | --- |
| `status`, `code`, `type`, `title`, `instance`, `headers` | El consumidor de la API, siempre |
| `message`, `details`, `params`, `extensions` | El consumidor de la API, solo cuando el error está expuesto |
| `cause`, `stack`, `remote` | Solo tu propio código. Los formatos incluidos nunca los envían |

[Reglas de exposición](../reference/exposing-rules.md) dice cuándo está expuesto un error.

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

- [Vida de un error](life-of-an-error.md): de un valor lanzado a un `RenderedError`.
- [Errores](../reference/errors.md) y [Documento de problema](../reference/problem-document.md):
  todos los miembros, uno a uno.
