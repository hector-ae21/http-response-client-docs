---
title: "Visión y alcance"
description: "El problema que resuelve http-response-client, sus funciones, lo que deja fuera y sus restricciones."
---

# Visión y alcance

## Problema { #problem }

| Elemento | Enunciado |
| --- | --- |
| El problema | Una API describe sus errores dos veces: donde se lanzan y, otra vez, donde se leen. |
| Afecta a | Quien escribe una API y quien escribe el código que la llama. |
| Su impacto | Los dos lados se separan, cada framework responde con su propia estructura y un mensaje interno puede llegar al consumidor. |
| Una solución | Declararía cada error una vez, respondería con una sola estructura documentada, enviaría solo lo público y daría al consumidor el mismo error tipado. |

## Posición { #position }

http-response-client es una biblioteca, no un servicio. En el servidor, un adaptador se
conecta al mecanismo de errores de tu framework. En el cliente, una función lee una
respuesta que ya tienes. Los dos lados usan los mismos errores.

## Funciones { #features }

| Función | Punto de entrada | Casos de uso |
| --- | --- | --- |
| Una clase por cada código de estado, y catálogos tipados | Raíz | [UC-01](actors-and-use-cases.md#uc-01), [UC-02](actors-and-use-cases.md#uc-02) |
| La misma respuesta en doce frameworks y entornos | Uno por cada [adaptador](../frameworks/index.md) | [UC-03](actors-and-use-cases.md#uc-03) |
| Errores recuperados de una respuesta de fetch, axios u otro cliente | `/client` | [UC-04](actors-and-use-cases.md#uc-04) |
| Errores que pasan de un servicio al siguiente | Raíz y `/client` | [UC-05](actors-and-use-cases.md#uc-05) |
| Validación con cualquier Standard Schema | `/validation` | [UC-06](actors-and-use-cases.md#uc-06) |
| Respuestas de OpenAPI creadas a partir de un catálogo | `/openapi` | [UC-07](actors-and-use-cases.md#uc-07) |
| Una aserción para documentos de problema | `/testing` | [UC-08](actors-and-use-cases.md#uc-08) |
| Errores de Prisma Client como errores HTTP | `/prisma` | [UC-03](actors-and-use-cases.md#uc-03) |
| Textos en el idioma de la petición | `/i18n` | [UC-03](actors-and-use-cases.md#uc-03) |

## Lo que queda fuera { #what-is-left-out }

- **Enviar peticiones.** El cliente lee una respuesta. No llama a `fetch`, no repite peticiones ni
  fija un tiempo de espera.
- **Registrar errores.** La opción `onError` te da el error. Tú eliges adónde va. Consulta
  [Registro de errores](../guides/logging.md).
- **Controlar el acceso.** `Unauthorized` y `Forbidden` describen una decisión que ha tomado
  tu código.
- **Respuestas correctas.** Los estados inferiores a 300 no son errores, y el paquete no
  tiene nada para ellos.
- **GraphQL y RPC en NestJS.** El filtro deja esos errores a Nest. Consulta
  [NestJS](../frameworks/nestjs.md).

## Restricciones { #constraints }

| Restricción | Fuente |
| --- | --- |
| Node.js 20 o posterior | [`package.json`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/package.json) |
| Sin dependencias en tiempo de ejecución; los paquetes de NestJS son dependencias entre pares opcionales | [`package.json`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/package.json) |
| La raíz y `/client` se pueden empaquetar para un navegador | [`test/bundle.test.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/test/bundle.test.mjs) |
| Funcionan tanto `import` como `require` | [`test/package.test.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/test/package.test.mjs) |
| La respuesta por defecto sigue la [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) | [`src/core/problem.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/core/problem.ts) |

Las versiones de cada framework están en [Compatibilidad](../releases/compatibility.md).
