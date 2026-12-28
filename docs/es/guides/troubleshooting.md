---
title: "Solución de problemas"
description: "Respuestas que no son las esperadas, por qué ocurren y qué hacer."
---

# Solución de problemas

## La respuesta no muestra mi mensaje { #hidden-message }

El error está oculto y se envía el mensaje por defecto de su estado.

| Causa | Qué hacer |
| --- | --- |
| El estado es 500 o superior | Declara el error en un [catálogo](error-catalog.md) o define `expose: true` en ese error. |
| El valor lanzado no es un error HTTP | Se responde como un 500. Conviértelo con la [opción `map`](../reference/options.md#map). |

No definas `expose: true` en el manejador en producción: envía el mensaje
original de todos los errores. Consulta las
[reglas de exposición](../reference/exposing-rules.md).

## Un error de otro servicio pasa a ser un 502 { #bad-gateway }

Un error leído de una respuesta se responde como un 502 oculto, para no filtrar lo
que dijo el otro servicio. Usa [`forward`](forwarding.md) para reenviarlo.

## Todo se responde como un 500 { #always-500 }

| Causa | Qué hacer |
| --- | --- |
| Una función de `map` es `async` o falla | Hazla síncrona. El fallo es la `cause` del error que recibe `onError`. |
| Un `format` propio falla o es `async` | Hazlo síncrono. Mientras tanto se responde un 500 genérico en el formato de problema. |

La respuesta nunca dice el motivo. Lee el error original en
[`onError`](logging.md).

## Falta `requestId` { #request-id }

El valor debe tener entre 1 y 200 caracteres ASCII visibles. Cualquier otro se
omite. El formato clásico no lo incluye.

## El cliente recibe un error sin su cuerpo { #empty-body }

| Causa | Qué hacer |
| --- | --- |
| El cuerpo ya se había leído | Da la respuesta a `ensureOk` o `parseError` antes de leerla. |
| El cuerpo ocupa más de 1 MiB | Aumenta [`maxBodySize`](../reference/client.md#limits). |
| La petición se canceló mientras se leía el cuerpo | Dale más tiempo. |

El error conserva el estado de la respuesta en todos los casos.

## Un tiempo de espera agotado no es un `HttpError` { #timeout }

`fetch` rechaza la petición antes de que haya respuesta, así que no hay error que
leer. Trata ese rechazo aparte. Consulta
[tiempos de espera y cancelaciones](../reference/client.md#timeouts).

## `require` falla con NestJS 12 { #nest-require }

NestJS 12 solo incluye ES modules. Usa Node.js 20.19 o posterior, o `import`.
Consulta la [compatibilidad](../releases/compatibility.md#frameworks).
