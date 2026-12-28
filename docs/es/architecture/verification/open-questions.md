---
title: "Preguntas abiertas"
description: "Lo que el código de http-response-client no responde, y lo que resolvió la versión 3.0.3."
---

# Preguntas abiertas

Estas páginas se escribieron a partir del código y de sus pruebas. Muestran lo que hace la biblioteca, pero no siempre si es intencionado. Lo que no pueden responder está aquí.

## Abiertas { #open }

| ID | Pregunta | Afecta a |
| --- | --- | --- |
| Q-003 | Una validación fallida tiene el código `VALIDATION` en Elysia ([`src/elysia/index.ts:77`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/elysia/index.ts#L77)) y `VALIDATION_FAILED` en `validate` ([`src/validation/error.ts:36`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/validation/error.ts#L36)). `LibraryErrorCode` solo incluye el segundo ([`src/types/i18n.ts:35`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/i18n.ts#L35)), así que unos textos tipados con un catálogo no pueden contener el primero. ¿Deberían ser un solo código? | translateError, validateRequest |
| Q-006 | El flujo A4 de testErrorResponse no tiene ninguna prueba. ¿Debería tenerla? | testErrorResponse |
| Q-007 | `onError` recibe el valor original, y `remote` conserva la dirección, las cabeceras y el cuerpo de otro servicio ([`src/types/client.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/types/client.ts#L4)). Pueden contener datos personales o credenciales, y nada los elimina. ¿Quién es responsable de limpiarlos antes de registrarlos? | answerError, recoverError |
| Q-008 | ¿Quién confirma los objetivos, las prioridades, los roles y lo que queda fuera del alcance? El código no lo dice. | Visión y requisitos |
| Q-009 | ¿Hay un límite para el tiempo que puede añadir preparar o leer un error? No se ha encontrado ninguna prueba de rendimiento. | RNF-008 |
| Q-010 | Los nombres reservados por un documento de problema están escritos dos veces ([`src/core/problem.ts:5`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/core/problem.ts#L5) y [`src/client/parse.ts:4`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/client/parse.ts#L4)). ¿Deberían compartir una lista el servidor y el cliente? | answerError, recoverError |

## Resueltas en 3.0.3 { #resolved }

| ID | Pregunta | Respuesta |
| --- | --- | --- |
| Q-001 | ¿Debería la descripción de una entrada de catálogo de estado 304 omitir el contenido? | El contenido está vacío ([`src/openapi/index.ts:81`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/openapi/index.ts#L81)) |
| Q-002 | ¿Debería tolerarse en `errorResponses` una función de mensaje que falla, como al crear el error? | Las dos usan el mensaje por defecto del estado ([`src/openapi/index.ts:94`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/openapi/index.ts#L94)) |
| Q-004 | ¿Es intencionado un error 500 para una respuesta con un estado superior a 599? | Está documentado como intencionado ([`src/client/index.ts:46`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/src/client/index.ts#L46)) y probado ([`test/client.test.mjs:248`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/test/client.test.mjs#L248)) |
| Q-005 | ¿Debería decir el README qué errores con un estado desde 500 se exponen? | Lo dice ([`README.md:115`](https://github.com/hector-ae21/http-response-client/blob/v3.0.3/README.md#L115)) |
