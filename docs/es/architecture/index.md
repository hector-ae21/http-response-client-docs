---
title: "Arquitectura"
description: "Cómo está construido http-response-client: sus partes, el recorrido de un error, sus fronteras de confianza y las decisiones que lo explican."
---

# Arquitectura

Estas páginas explican cómo http-response-client `3.x` convierte un valor lanzado en
una respuesta, y esa respuesta de nuevo en un error. Describen la versión `3.0.2` y se
han escrito a partir de su código y de sus pruebas. Los enlaces al código abren los
ficheros de esa versión.

No las necesitas para usar el paquete. Para empezar, lee
[Primer error](../getting-started/first-error.md).

## Por dónde empezar { #where-to-start }

| Si quieres | Lee |
| --- | --- |
| Decidir si el paquete te encaja | [Visión y alcance](vision-and-scope.md) y después [Verificación y límites](verification-and-limits.md) |
| Saber quién hace qué con él | [Actores y casos de uso](actors-and-use-cases.md) |
| Revisar qué puede revelar una respuesta | [Vida de un error](life-of-an-error.md) y [Confianza y flujo de datos](trust-and-data-flow.md) |
| Cambiar el código o escribir un adaptador | [Componentes](components.md), [Modelo de dominio](domain-model.md) y [Decisiones](decisions.md) |
| Comprobar cómo llega una versión a npm | [Paquete y publicación](package-and-release.md) |

## Las páginas { #the-pages }

| Página | Propósito |
| --- | --- |
| [Visión y alcance](vision-and-scope.md) | Exponer el problema, las funciones y lo que queda fuera. |
| [Actores y casos de uso](actors-and-use-cases.md) | Nombrar cada rol y especificar las ocho cosas que hacen. |
| [Componentes](components.md) | Explicar el trabajo de cada carpeta y las reglas entre ellas. |
| [Modelo de dominio](domain-model.md) | Definir el error, el catálogo, el documento y la respuesta remota. |
| [Vida de un error](life-of-an-error.md) | Seguir un valor lanzado hasta la respuesta y decidir qué se oculta. |
| [Recuperación en el cliente](recovery-on-the-client.md) | Seguir una respuesta hasta volver a ser un error, con sus límites. |
| [Confianza y flujo de datos](trust-and-data-flow.md) | Decir qué cruza cada frontera y qué se comprueba en ella. |
| [Paquete y publicación](package-and-release.md) | Mostrar las dos compilaciones y el camino de una versión hasta npm. |
| [Decisiones](decisions.md) | Registrar qué se decidió, qué consecuencias tiene y la evidencia. |
| [Verificación y límites](verification-and-limits.md) | Decir qué pruebas cubren qué, y qué no cubre ninguna. |

## Propiedades que se cumplen siempre { #properties-that-hold-everywhere }

- Todos los adaptadores construyen su respuesta con la misma función,
  [`src/core/render.ts`](https://github.com/hector-ae21/http-response-client/blob/v3.0.2/src/core/render.ts).
- Un valor que no se reconoce como error HTTP se responde con un 500 que no dice nada
  de él.
- Los formatos incluidos nunca envían una pila ni una causa.
- Un error recibido de otro servicio se responde con un 502, salvo que tu código lo pase
  a `forward`.
- Una opción que falla no impide la respuesta.
- El paquete no hace peticiones de red, no guarda nada y no tiene dependencias en tiempo
  de ejecución.

## Diagramas { #diagrams }

Cada diagrama se dibuja a partir de un código PlantUML que se guarda con este sitio, y la
página dice lo mismo en texto. En un teléfono, toca un diagrama para abrirlo a tamaño
completo.
