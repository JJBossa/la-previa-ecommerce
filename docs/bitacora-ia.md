# Bitácora de IA

| Fecha | Herramienta | Encargo | Resultado y decisión | Verificación |
| --- | --- | --- | --- | --- |
| 19 de noviembre de 2026 | Codex | Implementar F07 y F08 desde el `main` actualizado e incorporar el logotipo suministrado en un commit aparte. | Se reutilizaron las modalidades, el cálculo de totales y la validación de stock. El pedido usa un identificador UUID y una copia versionada del resumen sin los datos del formulario. Se conservó la imagen oficial y se integró con el fondo lima mediante CSS. | Compilación de TypeScript/Vite y suites de Playwright. La suite de pedido prueba versiones, precios históricos, duplicados y almacenamiento bloqueado. La suite de compra prueba validaciones, recarga y consulta a 390 y 1366 px. |

| 19 de noviembre de 2026 | Codex | Entrenar e integrar dos modelos reproducibles para preferencias y productos relacionados. | Se eligió Random Forest con etiqueta generada por un proceso estocástico y K-Means con k elegido por silueta. React conserva solo sugerencias con stock positivo y habilitadas en el catálogo. Se versionan las salidas y el dataset. | Python regeneró el dataset y reentrenó ambos modelos. Las pruebas comprobaron perfiles distintos, vecinos del mismo grupo y filtrado. La suite de Chrome cubrió los enlaces a fichas y las resoluciones exigidas. |

La revisión del equipo y la bitácora completa de la evaluación siguen pendientes.
