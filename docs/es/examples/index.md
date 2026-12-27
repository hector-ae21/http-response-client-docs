---
title: "Ejemplos"
description: "Programas completos que usan http-response-client."
---

# Ejemplos

Cada ejemplo es un programa pequeño que puedes copiar, ejecutar y cambiar. Combina varias
funciones de la librería.

| Ejemplo | Muestra |
| --- | --- |
| [Catálogo compartido](shared-catalog.md) | Una API Express y su cliente comparten un catálogo de errores |
| [Pasarela](gateway.md) | Un servicio reenvía algunos errores de otro y oculta el resto |
| [Validación y OpenAPI](validation-openapi.md) | Peticiones validadas y el documento que describe sus errores |

## Ejecutar un ejemplo { #run }

El título de cada bloque es el nombre del archivo. Pon los archivos en una carpeta, define
`"type": "module"` en su `package.json`, compila con TypeScript y ejecuta `main.js` con
Node.js 20 o posterior.

## Un archivo por framework { #repository }

El repositorio tiene un servidor mínimo para cada framework en
[`examples/`](https://github.com/hector-ae21/http-response-client/tree/main/examples). Las
[páginas de los frameworks](../frameworks/index.md) explican cada uno.
