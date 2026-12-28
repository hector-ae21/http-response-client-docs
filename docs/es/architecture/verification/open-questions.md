---
title: "Preguntas abiertas"
description: "Lo que el código de http-response-client no responde, y lo que resolvieron las versiones 3.0.3 y 3.1.0."
---

# Preguntas abiertas

Estas páginas se escribieron a partir del código y de sus pruebas. Muestran lo que hace la biblioteca, pero no siempre si es intencionado. Lo que no pueden responder está aquí.

## Abiertas { #open }

| ID | Pregunta | Afecta a |
| --- | --- | --- |
| Q-008 | ¿Quién confirma los objetivos, las prioridades, los roles y lo que queda fuera del alcance? El código no lo dice. | Visión y requisitos |

## Resueltas en 3.1.0 { #resolved-3-1 }

| ID | Pregunta | Respuesta |
| --- | --- | --- |
| Q-003 | Una validación fallida tiene un código en Elysia y otro en `validate`. ¿Deberían ser un solo código? | No. Los códigos que se envían no cambian: [`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/elysia/index.ts#L77) envía `VALIDATION` y [`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/validation/error.ts#L36) `VALIDATION_FAILED`. `LibraryErrorCode` incluye los dos ([`src/types/i18n.ts:38`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/types/i18n.ts#L38)), así que un catálogo puede tipar un texto para cada uno |
| Q-006 | El flujo A4 de testErrorResponse no tiene ninguna prueba. ¿Debería tenerla? | La tiene ([`test/testing.test.mjs:74`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/test/testing.test.mjs#L74)) |
| Q-007 | ¿Quién limpia `remote` y el valor original antes de registrarlos? | La aplicación. La librería los pasa tal como son ([`src/types/handler.ts:75`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/types/handler.ts#L75), [`src/types/client.ts:8`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/types/client.ts#L8)). La [guía de registro](../../guides/logging.md#private-data) y [`examples/logging/redact.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/examples/logging/redact.mjs) muestran un `onError` que deja fuera las cabeceras y el cuerpo |
| Q-009 | ¿Hay un límite para el tiempo que puede añadir preparar o leer un error? | No se fija ningún objetivo. En una ejecución de [`scripts/benchmark.mjs`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/scripts/benchmark.mjs) con Node.js 24.14.0, preparar un error tardó 1,1 µs de mediana y 1,2 µs en el p95, y leerlo 22,0 µs de mediana y 30,9 µs en el p95. Estas cifras son de una ejecución, y variaron hasta unos 2 µs (preparar) y 42 µs (leer) según la carga de la máquina |
| Q-010 | ¿Deberían compartir una lista de miembros reservados el servidor y el cliente? | La comparten ([`src/core/reserved-members.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/core/reserved-members.ts#L5)) |

## Resueltas en 3.0.3 { #resolved }

| ID | Pregunta | Respuesta |
| --- | --- | --- |
| Q-001 | ¿Debería la descripción de una entrada de catálogo de estado 304 omitir el contenido? | El contenido está vacío ([`src/openapi/index.ts:81`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/openapi/index.ts#L81)) |
| Q-002 | ¿Debería tolerarse en `errorResponses` una función de mensaje que falla, como al crear el error? | Las dos usan el mensaje por defecto del estado ([`src/openapi/index.ts:94`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/openapi/index.ts#L94)) |
| Q-004 | ¿Es intencionado un error 500 para una respuesta con un estado superior a 599? | Está documentado como intencionado ([`src/client/index.ts:46`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/src/client/index.ts#L46)) y probado ([`test/client.test.mjs:248`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/test/client.test.mjs#L248)) |
| Q-005 | ¿Debería decir el README qué errores con un estado desde 500 se exponen? | Lo dice ([`README.md:115`](https://github.com/hector-ae21/http-response-client/blob/v3.1.0/README.md#L115)) |
