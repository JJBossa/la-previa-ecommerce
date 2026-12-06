# Registro de verificación técnica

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

Los resultados de Playwright y Python son técnicos. Quedan pendientes las sesiones, las correcciones derivadas y la repetición del checklist en el paquete definitivo. La ejecución alojada del PR #5 reportó [`startup_failure`](https://github.com/JJBossa/la-previa-ecommerce/actions/runs/45639791010).

La [carpeta provisional](LEEME.md) organiza las capturas y los registros sin incluir sesiones ficticias. Los avisos de consola y resultados de instalación se conservan en los logs locales.
