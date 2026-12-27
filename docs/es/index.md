---
title: "Lánzalo en el servidor. Atrápalo en el cliente"
description: "Errores HTTP tipados y seguros para cualquier framework de Node.js."
hide:
  - toc
---

<div class="site-hero" markdown>

<div class="site-hero__copy" markdown>

<p class="site-eyebrow">Errores HTTP tipados · http-response-client 3.x</p>

# Lánzalo en el servidor. <span>Atrápalo en el cliente.</span>

<p class="site-lead">Errores HTTP tipados y seguros para cualquier framework de
Node.js. Tu servidor responde con un documento de problema estándar, y quien llama
recupera el error.</p>

```console
npm install http-response-client
```

<div class="site-actions" markdown>

[Primeros pasos](getting-started/index.md){ .md-button .md-button--primary }
[Ver ejemplos](examples/index.md){ .md-button }

</div>

</div>

<div class="site-preview site-flow" markdown>

<p>1 · El servidor lanza</p>

```ts title="server.ts"
import express from 'express';
import { NotFound } from 'http-response-client';
import { errorHandler } from 'http-response-client/express';

const app = express();

app.get('/users/:id', () => {
  throw new NotFound('No such user');
});
app.use(errorHandler());
app.listen(3000);
```

<p>2 · La respuesta viaja</p>

```json title="404 application/problem+json"
{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "No such user"
}
```

<p>3 · El cliente atrapa</p>

```ts title="client.ts"
import { NotFound } from 'http-response-client';
import { ensureOk } from 'http-response-client/client';

try {
  const url = 'http://localhost:3000/users/42';
  await ensureOk(await fetch(url));
} catch (error) {
  if (!(error instanceof NotFound)) throw error;
  console.log(error.message);
}
```

</div>

</div>

<div class="site-facts" markdown>

<div markdown>**MIT**<span markdown>Licencia de código abierto</span></div>
<div markdown>**TypeScript**<span markdown>Incluye definiciones de tipos</span></div>
<div markdown>**Node.js 20+**<span markdown>Sin dependencias en ejecución</span></div>
<div markdown>**3.x**<span markdown>Línea documentada, ver [compatibilidad](releases/compatibility.md)</span></div>

</div>

## El problema que resuelve { #problem }

Una API necesita que cada fallo tenga el estado correcto y un cuerpo predecible.
No debe enviar a quien llama el mensaje de un error interno. Y el código que la
llama no debería tener que adivinar qué ha pasado a partir de un estado y un
texto.

## Qué hace { #what-it-does }

<div class="site-grid" markdown>

<div class="site-card" markdown>

<span class="site-step-number">01 · Servidor</span>

### Lánzalo { #throw }

Una clase para cada estado, o tu propio [catálogo](guides/error-catalog.md) con
valores tipados.

</div>

<div class="site-card" markdown>

<span class="site-step-number">02 · Respuesta</span>

### Envíalo { #send }

Un manejador para tu framework responde con un
[documento de problema](reference/problem-document.md) de la RFC 9457.

</div>

<div class="site-card" markdown>

<span class="site-step-number">03 · Cliente</span>

### Atrápalo { #catch }

`fetch`, axios y otros clientes convierten la respuesta de nuevo en
[el mismo error](getting-started/first-client.md).

</div>

</div>

También cubre la [validación](guides/validation.md), los
[errores de base de datos](guides/databases.md), las
[traducciones](guides/translations.md), [OpenAPI](guides/openapi.md) y las
[pruebas](guides/testing.md).

## Frameworks { #frameworks }

Todos los adaptadores aceptan las mismas opciones y responden el mismo documento
de problema.

[Express](frameworks/express.md) · [Fastify](frameworks/fastify.md) ·
[NestJS](frameworks/nestjs.md) · [Hono](frameworks/hono.md) ·
[Next.js y fetch](frameworks/nextjs-and-fetch.md) ·
[node:http](frameworks/node-http.md) · [Koa](frameworks/koa.md) ·
[hapi](frameworks/hapi.md) · [h3](frameworks/h3.md) ·
[Elysia](frameworks/elysia.md) · [SvelteKit](frameworks/sveltekit.md) ·
[AWS Lambda](frameworks/aws-lambda.md)

## Seguro por defecto { #safety }

<div class="site-grid" markdown>

<div class="site-card" markdown>

### Los errores del servidor son privados { #private }

Con estado 500 o superior, no se envían el mensaje ni los detalles de un error. La
excepción es un error del catálogo: lo declaras para que se lea.

</div>

<div class="site-card" markdown>

### Lo desconocido se oculta { #unknown }

Todo lo que no sea un error HTTP, o un error conocido de otra librería, responde un
500 genérico.

</div>

<div class="site-card" markdown>

### Otros servicios no se filtran { #upstream }

Un error leído de otro servicio responde un 502 oculto, salvo que lo
[reenvíes](guides/forwarding.md).

</div>

</div>

Las trazas y las causas no se envían nunca. `code`, `type`, `title`, `instance` y
las cabeceras sí, así que no pongas datos privados en ellos. Consulta las
[reglas de exposición](reference/exposing-rules.md) y el
[resumen de seguridad](security/index.md).

## Por dónde seguir { #next }

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### Primeros pasos { #get-started }

Instala el paquete, lanza un primer error y atrápalo.

[Abrir los primeros pasos](getting-started/index.md)

</div>

<div class="site-card" markdown>

### Guías { #guides }

Catálogos, validación, reenvío, registro y más.

[Abrir las guías](guides/index.md)

</div>

<div class="site-card" markdown>

### Referencia { #reference }

Errores, opciones, cliente y puntos de entrada.

[Abrir la referencia](reference/index.md)

</div>

<div class="site-card" markdown>

### Actualizar { #upgrading }

El paso de 2.x a 3.0, punto por punto.

[Abrir la guía de actualización](releases/upgrading.md)

</div>

</div>
