---
title: "Hono"
description: "Responde los errores de una aplicación Hono con onError y notFound."
---

# Hono

Registra dos manejadores y cada error lanzado, incluida `HTTPException`, se convertirá en un
documento de problema.

## Instalación { #install }

```console
npm install http-response-client hono
```

En Node.js también necesitas un servidor, como `@hono/node-server`.

## Una aplicación completa { #application }

`app.request` envía una petición sin servidor. Para escuchar, pasa `app.fetch` a `serve` de
`@hono/node-server`.

<!-- run -->

```ts title="app.ts"
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { NotFound } from "http-response-client";
import {
    errorHandler,
    notFoundHandler,
    type ErrorHandlerOptions,
    type HonoRequestLike,
} from "http-response-client/hono";

const app = new Hono();

const options: ErrorHandlerOptions<HonoRequestLike> = {
    onError: (original) => console.error(original),
};

app.onError(errorHandler(options));
app.notFound(notFoundHandler(options));

app.get("/users/:id", async (context) => {
    throw new NotFound(`User ${context.req.param("id")} does not exist`, {
        code: "USER_NOT_FOUND",
    });
});

app.get("/private", () => {
    throw new HTTPException(403, { message: "Members only" });
});

const response = await app.request("/users/42");
console.log(response.status, response.headers.get("content-type"));
console.log(await response.text());

console.log(await (await app.request("/private")).text());
console.log(await (await app.request("/nothing")).text());
```

`GET /users/42` responde:

```http
HTTP/1.1 404 Not Found
content-type: application/problem+json

{
    "type": "about:blank",
    "title": "Not Found",
    "status": 404,
    "detail": "User 42 does not exist",
    "code": "USER_NOT_FOUND"
}
```

## Orden de registro { #order }

`onError` y `notFound` se pueden registrar antes o después de las rutas. Cada uno sustituye al
manejador anterior del mismo tipo.

## Rutas no encontradas { #not-found }

`notFoundHandler(options)` responde un `NotFound`. No usa las opciones de `onError`, así que
pásale el mismo objeto, como arriba.

## Errores asíncronos { #async-errors }

Hono pasa a `onError` los rechazos de manejadores y middleware `async`.

## Qué convierte el adaptador { #converted }

Una `HTTPException` conserva su estado, mensaje y causa. El `GET /private` anterior responde:

```json
{
    "type": "about:blank",
    "title": "Forbidden",
    "status": 403,
    "detail": "Members only"
}
```

Una `HTTPException` creada con su propio `res` devuelve esa respuesta, salvo que no se pueda
construir, por ejemplo porque su cuerpo ya se ha leído. En ese caso se convierte en un
documento de problema.

## Opciones { #options }

Las [opciones comunes](../reference/options.md). `context.request` en ellas es `c.req`. En una
aplicación con bindings o variables, indica el tipo de la petición como argumento de tipo de
`errorHandler`.

## Límites { #limits }

- Las cabeceras ya establecidas en el contexto, como las de `hono/cors`, se conservan, salvo
  las que estropearían el error.
- Hono 4 solo pasa a `onError` objetos `Error`. Si lanzas otra cosa, como un texto, es Hono
  quien rechaza la petición. Hono 5 responde un 500 oculto.
- El manejador se ejecuta antes de enviar la respuesta. No ve lo que falla mientras se envía
  un stream.

## Versiones probadas { #versions }

Hono 4, y Hono 5 en Node.js 22.12 o posterior.

Consulta también [formatos de respuesta](../guides/formats.md) y [pruebas](../guides/testing.md).
