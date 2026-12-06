# Registro de verificación técnica

## Verificación de la Etapa 12 desde la carpeta exportada

El responsable del equipo informó que ejecutó el proyecto desde `LP-entrega-provisional`. `npm ci` instaló satisfactoriamente 87 paquetes y la auditoría de npm informó cero vulnerabilidades en esa instalación. Vite 6.4.6 arrancó en 645 ms.

| Comprobación manual | Resultado |
| --- | --- |
| 1. Carga de la página principal | Aprobada |
| 2. Visualización del catálogo y sus imágenes | Aprobada |
| 3. Buscador y filtros | Aprobada |
| 4. Modificación de cantidades | Aprobada |
| 5. Cálculo de totales | Aprobada |
| 6. Validación de campos incorrectos del checkout | Aprobada |
| 7. Generación del pedido ficticio | Aprobada |
| 8. Recuperación del pedido después de recargar | Aprobada |
| 9. Funcionamiento de las recomendaciones | Aprobada |
| 10. Enlaces de campañas, ayuda y políticas | Aprobada |

**Resultado manual.** 10/10 aprobadas desde el paquete exportado. El equipo preparó el registro `08-pruebas-tecnicas/verificacion-final-paquete.md` para la carpeta local de evidencias.

### Modelos en la carpeta exportada

El equipo comprobó los modelos con Python 3.13.17, NumPy 2.3.4, SciPy 1.16.3, scikit-learn 1.7.2, joblib 1.5.2 y threadpoolctl 3.6.0. Informó esta ejecución de PowerShell:

```powershell
& ml/.venv/Scripts/python.exe -m unittest discover -s ml -v
```

| Prueba | Resultado |
| --- | --- |
| `test_cluster_neighbors_are_distinct_and_from_the_same_group` | OK |
| `test_supervised_results_follow_predictions_and_budget` | OK |
| `test_training_reproduces_dataset_predictions_and_metrics` | OK |

**Resultado.** 3/3 aprobadas en 2,165 s. El equipo preparó `08-pruebas-tecnicas/python-test-local.txt` para la carpeta local. Los resultados de la comprobación del entrenamiento y de las métricas mantienen los valores versionados.

| Modelo | Datos y configuración | Métricas verificadas |
| --- | --- | --- |
| Random Forest | 1.800 observaciones sintéticas, 120 árboles | Exactitud 70,00 %. F1 macro 0,674521. |
| K-Means | 14 productos agrupados, cuatro grupos seleccionados | Silueta 0,865129. |

### Total local acumulado

| Lugar de ejecución | Pruebas aprobadas |
| --- | ---: |
| Repositorio local sobre `c975fbb` | 15 unitarias + 68 de navegador = 83 |
| Carpeta exportada `LP-entrega-provisional` | 3 de aprendizaje automático |
| Total automatizado de las dos ejecuciones | 86 |
| Comprobaciones manuales adicionales en la carpeta exportada | 10 |

Este acumulado se documenta por separado de la ejecución histórica de la Etapa 9. Los archivos locales de la Etapa 12 no estaban disponibles en Codex. Los resultados provienen de lo informado por el responsable del equipo. [Inventario de evidencias](evidencias.md)

## Ejecución local en Windows · `c975fbb`

El equipo ejecutó `npm test` sobre [`c975fbb`](https://github.com/JJBossa/la-previa-ecommerce/commit/c975fbb8c9ffd99e09910751c970d86c25324a86), fusión del PR #10. El equipo facilitó los siguientes resultados de la salida de PowerShell. La ejecución se hizo desde el proyecto local. La comprobación desde la carpeta exportada se registró posteriormente en la Etapa 12.

| Caso | Resultado esperado | Resultado obtenido en Windows | Estado |
| --- | --- | --- | --- |
| Compilación | TypeScript verifica el código y Vite genera la versión de producción. | Compilación aprobada con Vite 6.4.6 en 3,12 s. | Aprobado |
| Reglas de carrito, pedido y recomendaciones | Las pruebas unitarias respetan las reglas de cantidades, totales y disponibilidad. | 15/15 aprobadas en 809 ms. | Aprobado |
| Tienda, carrito y checkout | Los recorridos automatizados comprueban catálogo, compra simulada y recuperación del pedido. | Casos incluidos en las 68 pruebas de navegador aprobadas. | Aprobado |
| Navegación adaptable | Los recorridos se ejecutan en escritorio y móvil. | 34/34 a 1366 px y 34/34 a 390 px. Suite de navegador 68/68 en 31,5 s. | Aprobado |
| A/B, contraste y confirmación al agregar | Ambas variantes del botón funcionan y los textos medidos alcanzan al menos 4,5:1. | Casos incluidos en la suite aprobada y valores de contraste registrados abajo. | Aprobado |
| Recomendaciones, operaciones y políticas | La tienda muestra recomendaciones y conserva los flujos de demostración de entrega, ayuda y políticas. | Casos incluidos en la suite de navegador aprobada. | Aprobado |
| Capturas automatizadas | La ejecución deja archivos PNG para la evidencia visual. | 44 capturas PNG generadas. | Confirmado |
| Total local | Completar las pruebas unitarias y de navegador. | 83/83 pruebas aprobadas. | Aprobado |

| Medición | Contraste registrado |
| --- | ---: |
| Acción principal | 16,37:1 |
| Aviso de mayoría de edad | 15,63:1 |
| Texto secundario | 12,46:1 |
| Variante A | 15,63:1 |
| Variante B | 16,37:1 |
| Confirmación posterior al agregado | 9,95:1 |

El total de 83 corresponde a esta ejecución web. Las pruebas de Python de la Etapa 9 son históricas. La comprobación local de los modelos de la Etapa 12 se realizó por separado desde la carpeta exportada.

## Preparación y auditoría de la entrega provisional

El equipo ejecutó el exportador desde el proyecto local y creó `C:\Users\bossa\Desktop\LP-entrega-provisional`. Después añadió manualmente las evidencias al árbol exportado. Este es el comando histórico de la preparación:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ".\docs\entrega\preparar-carpeta.ps1" -Destino "..\LP-entrega-provisional" -Resultados ".\test-results" -CommitAplicacion c975fbb
```

La auditoría anterior de ChatGPT inspeccionó el comprimido de la carpeta provisional. Los hallazgos se documentan en el [inventario](evidencias.md). La auditoría comprobó archivos y registros. La ejecución de 83 pruebas proviene del proyecto local en Windows. La organización por problema, el registro independiente de compras y el reemplazo del PDF se incorporaron posteriormente según confirmó el equipo.

## Etapa 9 · Orientación y legibilidad

Comparación de [`4572999`](https://github.com/JJBossa/la-previa-ecommerce/commit/45729996092a536901a0421711d8fcc61241035c), versión utilizada en las sesiones, y [`d14b1f0`](https://github.com/JJBossa/la-previa-ecommerce/commit/d14b1f0c65c6825485d3945cf7b230e61dd5338e), implementación posterior. Las mediciones se obtuvieron en Chromium 156 con los mismos viewports de 390 × 844 y 1366 × 900 px y una unidad de Onda Limón en el carrito. Los estilos usan unidades relativas.

| Elemento | Antes | Después |
| --- | ---: | ---: |
| Categoría y filtro | 14 px | 16 px |
| Formato y disponibilidad en tarjeta | 15 px | 16 px |
| Texto del botón de compra en tarjeta y «Actualizar» | 14 px | 16 px |
| Ayuda de cantidad y plazo de entrega | 14 px | 16 px |
| Altura de búsqueda, filtro, botón de compra en tarjeta y «Actualizar» | 44 px | 48 px |
| Campo de cantidad, ancho × alto | 64 × 44 px | 52 × 48 px |
| Botones de cantidad «−» y «+» | Sin controles | 48 × 48 px |
| Alto del acceso al carrito en encabezado | 44 px | 48 px |
| Botón experimental, ancho × alto (redondeado) | 137,06 × 48 px | 137,06 × 48 px |

El botón experimental conserva la posición antes/después, con origen superior izquierdo en (36,19; 426,16) a 390 px y (128; 662,95) a 1366 px. El contraste medido es 12,46:1 para categoría, condiciones, ayuda de cantidad y plazos, y 9,95:1 para el texto secundario de la confirmación. El A/B conserva 15,63:1 para A y 16,37:1 para B.

La comprobación con Onda Limón registró $1.190 con una unidad y $2.380 con dos, para retiro. Las pruebas de navegador también comprueban costos de despacho, validación manual, recuperación de pedidos y recomendaciones. El [registro de correcciones](../validacion/correcciones.md) incluye las rutas de cada captura y las comprobaciones previstas por el equipo.

La ejecución final de `npm test -- -- --config playwright/.cache/cloud.config.ts` con Node.js 24.22.3 y Chromium 156 compiló la aplicación y aprobó 15 pruebas unitarias y 68 de navegador, 34 por ancho. La configuración local usa Chromium en Codex Cloud. Pasaron además las tres pruebas existentes de Python 3.13 sobre recomendaciones. El registro histórico suma 86 pruebas aprobadas. La Etapa 10 revisó la evidencia documental sobre `3368fc3`. Las 86 pruebas corresponden a la ejecución de la Etapa 9, sobre `d14b1f0`.

### Comprobación manual posterior informada por el equipo

En la comprobación manual, el equipo informó que la vista de Onda Limón con dos unidades muestra precio unitario $1.190, subtotal $2.380, retiro $0 y total final $2.380. El equipo conserva la captura original de ese estado y capturas complementarias de Onda Tónica Original con dos unidades y el stock máximo alcanzado. La disponibilidad de los originales y los destinos se detallan en el [inventario](evidencias.md).

El equipo también informó actividades con U01–U03 después de las correcciones. Las tres personas participaron sin ayuda. Dos realizaron su actividad sin dificultades y U03 mostró mejora parcial. El [registro posterior](../validacion/correcciones.md#comprobación-parcial-posterior-informada-por-el-equipo) conserva el alcance y la observación original.

## Actualización del botón A/B

La prueba de «Ver catálogo» compara A con contorno y B con relleno sólido a 390 y 1366 px. Los estilos computados dan 15,63:1 para el texto de A y 16,37:1 para el de B. El contorno y el foco blancos dan 15,63:1 frente a la portada en ambas variantes. La comparación visual verifica la portada completa excluyendo el botón y el selector, y las pruebas de interacción comprueban acceso por teclado, clic y toque. El botón habitual se verifica sin el parámetro experimental.

En Codex Cloud con Node.js 24.22.3 y Chromium 156, `npm test` con la configuración local de Playwright para Chromium compiló la aplicación y pasó las 15 pruebas unitarias y las 60 de navegador (30 por ancho).

Las capturas `portada-A.png` y `portada-B.png` están en las carpetas de la prueba «evaluación A/B cambia el relleno…» en `test-results/`, una por ancho. Ambas variantes se capturan al inicio de la portada, con el mismo viewport y sin hover ni foco. El protocolo y los registros vacíos para participantes están en [Prueba A/B](../validacion/prueba-ab.md).

## Auditoría histórica del PR #5

### Versión y entorno

- **Aplicación verificada:** `c41cc0d928c5dc6e298ad812ba64136fe745fc91`, punta del [PR #5](https://github.com/JJBossa/la-previa-ecommerce/pull/5) al iniciar la auditoría. Las capturas se regeneraron desde una exportación limpia de ese commit. La Etapa 8 añade puntos de captura en las pruebas de checkout y recomendaciones. La aplicación, el logotipo, la paleta y los modelos son los mismos.
- **Base de la rama de entrega:** `849c7f449c6993692b05cbfa563e15441db7acb7`, fusión del PR #5. Al iniciar la auditoría, `main` estaba en `9f3d20f368b41f739b0384ef6e9351e80ddf1ae4`. La punta auditada del PR #5 y el commit de fusión contienen el mismo árbol.
- **Entorno:** Windows, Node.js 26.13.1, npm 11.20.0, Google Chrome 158.0.8127.37, Python 3.13.17 y scikit-learn 1.7.2. La ejecución de Python usó un entorno virtual nuevo con las dependencias de `ml/requirements.txt`.
- **Instalación limpia:** `npm ci` terminó e informó 87 paquetes instalados. npm avisó del script de instalación de esbuild en su control `allowScripts`. Las pruebas y el arranque funcionaron con la configuración existente. El navegador Chrome debe estar instalado. El entorno de pruebas necesita libres los puertos que usa Vite.

### Casos ejecutados

| Caso | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- |
| Arranque con el README | Vite sirve la tienda y se puede abrir el catálogo. | Tras `npm ci`, `npm run dev` respondió HTTP 200. Chrome abrió la portada y navegó al catálogo con productos. | Aprobado |
| Producción | Comprobación TypeScript y compilación de Vite. | `npm test` generó `dist/` y Playwright lo sirvió con Vite Preview. | Aprobado |
| F01–F04 | Marca y CTA, al menos 12 ítems comprables, búsqueda y ficha con datos, condiciones y acción. | La [suite de tienda](../../tests/storefront.spec.ts) confirmó las 14 fichas, 12 comprables, filtros combinados y mensajes sin coincidencias en ambos anchos. | Aprobado |
| Carga del catálogo | Mostrar un aviso mientras el catálogo se resuelve y retirarlo al cargar los resultados. | La [prueba de Chrome](../../tests/storefront.spec.ts) observó el aviso visible con rol de estado antes del catálogo y luego verificó su retirada y el recuento de productos a 390 y 1366 px. Se usó la app de producción sin introducir esperas en el sitio. | Aprobado |
| F05–F06 | Editar, eliminar, restringir por stock y recalcular cada modalidad. | La [suite de carrito](../../tests/cart.spec.ts) verificó montos, invalidez de cantidades y bloqueos. Retiro $0 y despacho simulado $2.990. | Aprobado |
| Compra completa y F07 | Validar obligatorios, formatos, edad y carrito vacío. Poder corregir sin perder datos. | La [suite de checkout](../../tests/checkout.spec.ts) llegó a confirmación normal y tras corregir el formulario. Las capturas `checkout.png` y `checkout-validacion.png` registran ambos estados. | Aprobado |
| F08 | Recuperar número, ítems, cantidades, importe, modalidad y estado. | Chrome recuperó el mismo pedido tras recargar y por número. Verificó también que el catálogo modificado no cambia el histórico. Capturas `confirmacion.png` y `pedido-recuperado.png`. | Aprobado |
| Diseño y contraste | Misma compra a 390 y 1366 px. Mínimo 4,5:1 en tres combinaciones, incluida la acción. | En ambos anchos, acción 16,37:1, aviso de edad 15,63:1 y texto secundario de producto 12,46:1. Se comprobó foco visible, estados interactivos y ausencia de desborde horizontal en los recorridos cubiertos. | Aprobado |
| Variante A/B técnica | Mostrar un único cambio dentro del botón, con acceso al catálogo y compra operativos. | A y B conservan dimensiones y contraste de texto. Las capturas de la portada difieren solo en el borde interior de 1 a 4 px. | Aprobado |
| Random Forest y K-Means | Regenerar dataset, entrenar y reproducir métricas y exportaciones. | Pasaron los 3 casos de [Python](../../ml/test_models.py). Exactitud 70,00 % y F1 macro 0,674521 en el conjunto sintético de prueba. K-Means seleccionó k=4 con silueta 0,865129. | Aprobado |
| Integración ML | Cambiar de perfil y mostrar vecinos comprables. | Chrome verificó ambos perfiles y el filtrado por stock. Capturas `perfil-inicial.png`, `perfil-alternativo.png` y `relacionados.png`. | Aprobado |
| Operación | Abrir ambos CTA de campaña, ayuda, entrega y políticas. Guardar una consulta de prueba solo si el almacenamiento funciona. | Pasaron las [pruebas de operación](../../tests/operations.spec.ts), incluido fallo y reintento del guardado. Capturas de las dos campañas, ayuda, consulta registrada, entrega y políticas en ambos tamaños. | Aprobado |
| Arquitectura y seguridad | Documentar componentes, límites locales y medidas aplicadas. | El [diagrama](../arquitectura.md) explica datos, alojamiento y los riesgos. Las pruebas verifican validación de compras, guardado sin datos del formulario y recuperación local. | Verificado en el alcance del prototipo |
| Totales de suites | Compilación, unitarias y navegador desde la copia limpia. | 15 unitarias y 58 de Chrome, 29 por resolución. | Aprobado |

### Evidencias y límites

En el momento de esta auditoría histórica quedaban pendientes las sesiones, las correcciones derivadas y la repetición del checklist en el paquete definitivo. Los resultados posteriores están en el registro de la Etapa 9 y el documento de correcciones. La ejecución alojada del PR #5 reportó [`startup_failure`](https://github.com/JJBossa/la-previa-ecommerce/actions/runs/45639791010).

La [carpeta provisional](LEEME.md) organiza las capturas y los registros sin incluir sesiones ficticias. Los avisos de consola y resultados de instalación se conservan en los logs locales.
