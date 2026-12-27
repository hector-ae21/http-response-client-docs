---
title: "Actores y casos de uso"
description: "Los cuatro roles en torno a http-response-client y los ocho casos de uso que responden a sus objetivos."
---

# Actores y casos de uso

Un rol no es una persona. En un equipo pequeño, una sola persona puede tenerlos todos.

## Actores { #actors }

| Actor | Objetivo |
| --- | --- |
| Desarrollador de la API | Lanzar un error donde ocurre y que se envíe la respuesta adecuada |
| Desarrollador del cliente | Saber qué error ha llegado, con sus datos tipados |
| Consumidor de la API | Recibir una sola estructura documentada. Es el programa que envía la petición |
| Operador | Encontrar la causa de un fallo que la respuesta oculta |

## Diagrama { #diagram }

<div class="site-diagram" role="region" aria-label="Diagrama de casos de uso UML desplazable" tabindex="0" markdown>

![Diagrama de casos de uso en el que el desarrollador de la API declara un catálogo y lanza, valida, describe, prueba y reenvía errores, el desarrollador del cliente los recupera, y el consumidor de la API y el operador participan en la respuesta](../../assets/diagrams/use-cases-es.svg)

</div>

[Abrir el código PlantUML](../../assets/diagrams/sources/use-cases-es.puml)

El desarrollador de la API inicia seis casos de uso: UC-01, UC-02, UC-05, UC-06, UC-07 y
UC-08. El desarrollador del cliente inicia UC-04. El consumidor de la API inicia UC-03 con
una petición, y el operador recibe su informe. Reenviar un error y probar una respuesta
incluyen recuperar uno, porque ambos leen un error de una respuesta.

La biblioteca no tiene usuarios ni permisos. Quién puede provocar cada error lo decide el
control de acceso de tu aplicación.

## UC-01 Declarar un catálogo { #uc-01 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador de la API. El desarrollador del cliente puede importar el mismo fichero |
| Punto de entrada | `defineErrors`, de la raíz |
| Empieza cuando | La aplicación necesita errores con un código propio |
| Resultado | Una factoría por cada código, que crea su error y lo reconoce |
| Si falla | Una definición no válida lanza un `TypeError` al declararla, no al usarla |
| Guía | [Catálogo de errores](../guides/error-catalog.md) |

## UC-02 Lanzar un error { #uc-02 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador de la API |
| Punto de entrada | Una factoría del catálogo, una clase como `NotFound` o `createError` |
| Empieza cuando | Una petición no se puede atender |
| Resultado | Un `HttpError` con su estado, mensaje, cabeceras y opciones |
| Si falla | Un estado fuera del intervalo de 300 a 599 se convierte en 500 |
| Guía | [Primer error](../getting-started/first-error.md) |

## UC-03 Responder con un problema { #uc-03 }

| Atributo | Valor |
| --- | --- |
| Actor | Consumidor de la API. El operador recibe el informe |
| Punto de entrada | El manejador o la función envolvente de cada [adaptador](../frameworks/index.md) |
| Empieza cuando | Una ruta lanza cualquier valor, o ninguna ruta coincide y el adaptador se ocupa de ello |
| Resultado | Una respuesta con la parte pública del error y una llamada a `onError` con el valor original |
| Si falla | Una opción `map` o `format` que falla da un 500 oculto |
| Detalles | [Vida de un error](life-of-an-error.md) |

## UC-04 Recuperar un error { #uc-04 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador del cliente |
| Punto de entrada | `ensureOk`, `parseError` o `errorFromResponse`, de `/client` |
| Empieza cuando | Ha llegado una respuesta |
| Resultado | Un error de la clase del estado, con la respuesta en `remote`. Por debajo de 400 no hay error |
| Si falla | Un cuerpo que no se puede leer o entender da el mensaje por defecto del estado |
| Detalles | [Recuperación en el cliente](recovery-on-the-client.md) |

## UC-05 Reenviar un error { #uc-05 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador de la API de un servicio que llama a otro |
| Punto de entrada | `forward`, de la raíz o de `/client` |
| Empieza cuando | El error del otro servicio es también la respuesta para tu consumidor |
| Resultado | Una copia limpia de un error 4xx, que solo conserva `retry-after` de sus cabeceras |
| Si falla | Cualquier otro estado da un 502 oculto. También un 401 o un 407 que no esté en `only` |
| Guía | [Reenvío entre servicios](../guides/forwarding.md) |

## UC-06 Validar una petición { #uc-06 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador de la API |
| Punto de entrada | `validate` o `validateSync`, de `/validation` |
| Empieza cuando | Una petición trae datos que un esquema describe |
| Resultado | El valor tipado que da el esquema |
| Si falla | Un error 422, o un 400, que enumera cada problema con un JSON Pointer |
| Guía | [Validación](../guides/validation.md) |

## UC-07 Describir los errores en OpenAPI { #uc-07 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador de la API |
| Punto de entrada | `errorResponses`, `problemSchema` y `components`, de `/openapi` |
| Empieza cuando | La API tiene un documento OpenAPI |
| Resultado | Una respuesta por cada estado, con un ejemplo por cada código |
| Si falla | Un mensaje que necesita params, sin params de ejemplo, muestra el mensaje por defecto de su estado |
| Guía | [OpenAPI](../guides/openapi.md) |

## UC-08 Probar una respuesta { #uc-08 }

| Atributo | Valor |
| --- | --- |
| Actor | Desarrollador de la API |
| Punto de entrada | `assertProblem`, de `/testing` |
| Empieza cuando | Una prueba tiene la respuesta de una ruta |
| Resultado | El error leído de la respuesta, tipado cuando se esperaba una entrada del catálogo |
| Si falla | Lanza un error llamado `AssertionError` que dice qué difiere |
| Guía | [Pruebas](../guides/testing.md) |
