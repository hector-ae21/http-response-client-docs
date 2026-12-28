---
title: "Requisitos"
description: "Qué hace http-response-client, para quién y dónde se describe cada requisito."
---

# Requisitos

Estas páginas dicen qué hace el paquete para las personas y los programas que lo usan, aparte de cómo está construido.

| Página | Pregunta que responde |
| --- | --- |
| [Visión y alcance](vision.md) | Qué problema resuelve y qué deja fuera |
| [Glosario](glossary.md) | Qué significa cada término |
| [Actores y casos de uso](actors-and-use-cases.md) | Quién hace qué con él |
| [Especificaciones de casos de uso](use-cases/index.md) | Qué ocurre en cada caso de uso, paso a paso |
| [Especificación complementaria](supplementary-specification.md) | Qué requisitos y reglas se cumplen en varios de ellos |

## De dónde vienen los requisitos { #where-they-come-from }

Se recuperaron de la versión publicada `3.0.3`: su código, sus pruebas y su README. El comportamiento se ha observado. Los objetivos y los roles se dedujeron de él, y el código no los confirma: consulta [Q-008](../verification/open-questions.md#open).

## Nombres e identificadores { #names }

| Forma | Significado |
| --- | --- |
| `UC-003` | Un caso de uso. Su nombre, como `answerError()`, es una etiqueta y no una función del paquete |
| `A1` | Un flujo alternativo de un caso de uso |
| `RF-001`, `RNF-001` | Un requisito funcional y un requisito de calidad |
| `RN-001` | Una regla de negocio |
| `Q-003` | Una pregunta abierta |
| `client/ensureOk` | La exportación `ensureOk` de `http-response-client/client`. Un nombre sin ruta es una exportación de la raíz |
