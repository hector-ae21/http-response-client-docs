---
title: "Registro de errores"
description: "Registra los errores en el servidor sin enviar detalles privados al cliente."
---

# Registro de errores

La respuesta oculta lo que ha fallado. Regístralo con `onError` y usa `requestId`
para encontrar la petición que te reporta un usuario.

## Registra lo que ha fallado { #on-error }

`onError(original, report)` se llama una vez por cada error que responde un
manejador. `original` es el valor lanzado, con su traza y su `cause`. `report`
tiene `error` (el error HTTP que se responde), `request` y `requestId`.

Este módulo registra los errores de servidor como errores y el resto como
información. Un logger de [pino](https://getpino.io) tiene los mismos métodos
`info` y `error`, así que puedes pasar uno. El de aquí escribe con `console`.

```ts title="logging.ts"
import { randomUUID } from 'node:crypto';
import type { ErrorHandlerOptions } from 'http-response-client';

export interface Logger {
  info(data: object, message: string): void;
  error(data: object, message: string): void;
}

const consoleLogger: Logger = {
  info: (data, message) => console.log(message, data),
  error: (data, message) => console.error(message, data),
};

export const logging = (logger: Logger = consoleLogger): ErrorHandlerOptions<Request> => ({
  requestId: (request) => request.headers.get('x-request-id') ?? randomUUID(),
  onError: (original, { error, requestId }) => {
    const level = error.status >= 500 ? 'error' : 'info';
    logger[level]({ err: original, status: error.status, requestId }, 'request failed');
  },
});
```

## Encuentra la petición { #request-id }

El valor de `requestId` se envía en el documento de problema, también en los
errores ocultos.

<!-- run -->

```ts title="main.ts"
import assert from 'node:assert/strict';
import { errorResponse } from 'http-response-client/fetch';
import { logging } from './logging.js';

const request = new Request('http://localhost/reports', {
  headers: { 'x-request-id': 'req-7f3a' },
});
const response = errorResponse(new Error('database down'), logging(), request);
const body = await response.text();

console.log(body);
assert.equal(JSON.parse(body).requestId, 'req-7f3a');
```

```json
{"type":"about:blank","title":"Internal Server Error","status":500,"detail":"The server encountered an unexpected condition that prevented it from fulfilling the request","requestId":"req-7f3a"}
```

La línea de registro tiene el error original `database down`. En el cliente, el
mismo identificador es `error.remote.requestId`.

El tipo de `request` es el de tu framework. Arriba es un `Request` de fetch, para
`http-response-client/fetch`. En Express, da al manejador el tipo `Request` de
Express y lee la cabecera con `request.get('x-request-id')`.

## Informa a Sentry u OpenTelemetry { #tracing }

`onError` también sirve para enviar los errores del servidor a otras
herramientas. Deja fuera los estados inferiores a 500, que son respuestas para
quien llama y no fallos tuyos.

Con Sentry:

```text
import * as Sentry from '@sentry/node';

errorHandler({
  onError: (original, { error, requestId }) => {
    if (error.status < 500) return;
    Sentry.captureException(original, { tags: { status: error.status, requestId } });
  },
});
```

Con OpenTelemetry, en el span activo:

```ts title="tracing.ts"
import { SpanStatusCode, trace } from '@opentelemetry/api';
import type { ErrorHandlerOptions } from 'http-response-client';

export const tracing: ErrorHandlerOptions = {
  onError: (original, { error }) => {
    const span = trace.getActiveSpan();
    if (!span || error.status < 500) return;
    span.recordException(original instanceof Error ? original : String(original));
    span.setStatus({ code: SpanStatusCode.ERROR });
  },
};
```

## Ten cuidado { #watch-out }

- La respuesta no espera a `onError`, y sus fallos se ignoran. Vacía tu logger al
  apagar.
- `requestId` debe tener de 1 a 200 caracteres ASCII visibles. Cualquier otro
  valor se omite.
- Una cabecera la elige quien llama. No la uses para controlar accesos.
- El [formato clásico](formats.md) no envía `requestId`.
- Un error que atrapas y tratas tú nunca llega a `onError`.

Relacionado: [reenvío](forwarding.md),
[referencia de opciones](../reference/options.md).
