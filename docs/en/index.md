---
title: "Throw it on the server. Catch it on the client"
description: "Typed, safe HTTP errors for any Node.js framework."
hide:
  - toc
---

<div class="site-hero" markdown>

<div class="site-hero__copy" markdown>

<p class="site-eyebrow">Typed HTTP errors · http-response-client 3.x</p>

# Throw it on the server. <span>Catch it on the client.</span>

<p class="site-lead">Typed, safe HTTP errors for any Node.js framework. Your
server answers with a standard problem document, and the caller gets the error
back.</p>

```console
npm install http-response-client
```

<div class="site-actions" markdown>

[Get started](getting-started/index.md){ .md-button .md-button--primary }
[Browse examples](examples/index.md){ .md-button }

</div>

</div>

<div class="site-preview site-flow" markdown>

<p>1 · The server throws</p>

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

<p>2 · The response travels</p>

```json title="404 application/problem+json"
{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "No such user"
}
```

<p>3 · The client catches</p>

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

<div markdown>**MIT**<span markdown>Open source license</span></div>
<div markdown>**TypeScript**<span markdown>Type definitions included</span></div>
<div markdown>**Node.js 20+**<span markdown>No runtime dependencies</span></div>
<div markdown>**3.x**<span markdown>Documented line, see [compatibility](releases/compatibility.md)</span></div>

</div>

## The problem it solves { #problem }

An API needs every failure to have the right status and a predictable body. It
must not send the message of an internal error to the caller. And the code that
calls it should not have to guess what went wrong from a status and a string.

## What it does { #what-it-does }

<div class="site-grid" markdown>

<div class="site-card" markdown>

<span class="site-step-number">01 · Server</span>

### Throw it { #throw }

One class for each status, or your own [catalog](guides/error-catalog.md) with
typed values.

</div>

<div class="site-card" markdown>

<span class="site-step-number">02 · Response</span>

### Send it { #send }

A handler for your framework answers with an RFC 9457
[problem document](reference/problem-document.md).

</div>

<div class="site-card" markdown>

<span class="site-step-number">03 · Client</span>

### Catch it { #catch }

`fetch`, axios and other clients turn the response back into
[the same error](getting-started/first-client.md).

</div>

</div>

It also covers [validation](guides/validation.md),
[database errors](guides/databases.md), [translations](guides/translations.md),
[OpenAPI](guides/openapi.md) and [tests](guides/testing.md).

## Frameworks { #frameworks }

Every adapter takes the same options and answers the same problem document.

[Express](frameworks/express.md) · [Fastify](frameworks/fastify.md) ·
[NestJS](frameworks/nestjs.md) · [Hono](frameworks/hono.md) ·
[Next.js and fetch](frameworks/nextjs-and-fetch.md) ·
[node:http](frameworks/node-http.md) · [Koa](frameworks/koa.md) ·
[hapi](frameworks/hapi.md) · [h3](frameworks/h3.md) ·
[Elysia](frameworks/elysia.md) · [SvelteKit](frameworks/sveltekit.md) ·
[AWS Lambda](frameworks/aws-lambda.md)

## Safe by default { #safety }

<div class="site-grid" markdown>

<div class="site-card" markdown>

### Server errors stay private { #private }

At status 500 or above, the message and details of an error are not sent. A
catalog error is the exception: you declare it to be read.

</div>

<div class="site-card" markdown>

### Unknown errors are hidden { #unknown }

Anything that is not an HTTP error, or a known error of another library, answers a
generic 500.

</div>

<div class="site-card" markdown>

### Other services do not leak { #upstream }

An error read from another service answers a hidden 502, unless you
[forward](guides/forwarding.md) it.

</div>

</div>

Stacks and causes are never sent. `code`, `type`, `title`, `instance` and headers
are, so keep private data out of them. See the
[exposing rules](reference/exposing-rules.md) and the
[security overview](security/index.md).

## Where to go next { #next }

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### Get started { #get-started }

Install the package, throw a first error and catch it.

[Open the first steps](getting-started/index.md)

</div>

<div class="site-card" markdown>

### Guides { #guides }

Catalogs, validation, forwarding, logging and more.

[Open the guides](guides/index.md)

</div>

<div class="site-card" markdown>

### Reference { #reference }

Errors, options, client and entry points.

[Open the reference](reference/index.md)

</div>

<div class="site-card" markdown>

### Upgrading { #upgrading }

Moving from 2.x to 3.0, step by step.

[Open the upgrade guide](releases/upgrading.md)

</div>

</div>
