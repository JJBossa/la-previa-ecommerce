# Etapa 9 · Correcciones derivadas de la validación

Tres personas externas al equipo, U01, U02 y U03, probaron la versión [`4572999`](https://github.com/JJBossa/la-previa-ecommerce/commit/45729996092a536901a0421711d8fcc61241035c). El equipo proporcionó tiempos, observaciones y promedios. El dispositivo, el ancho, el medio de interacción y la fecha de cada sesión no se registraron en el resumen recibido. La implementación posterior es [`d14b1f0`](https://github.com/JJBossa/la-previa-ecommerce/commit/d14b1f0c65c6825485d3945cf7b230e61dd5338e), en la rama `fix/etapa-9-correcciones-validacion-usuarios`.

## Registro funcional

| Código | Resultado | Tiempo | Observación y ayuda |
| --- | --- | ---: | --- |
| U01 | Completa | 55,00 s | Requirió aclaración sobre las modalidades de entrega. |
| U02 | Completa | 68,06 s | Observación y ayuda durante la tarea sin registro en el resumen recibido. |
| U03 | Completa | 240,55 s | Le costó encontrar el carrito, identificar las condiciones del producto y comprender el siguiente paso. Ayuda específica sin registro en el resumen recibido. |

Los seis intentos de identificación de «Ver catálogo» y la elección de B se registran con sus tiempos en [Prueba A/B](prueba-ab.md).

## TAM/UTAUT

| Dimensión | Promedio informado |
| --- | ---: |
| Utilidad percibida | 4,17 |
| Facilidad de uso | 4,17 |
| Expectativa de desempeño | 4,33 |
| Expectativa de esfuerzo | 3,83 |
| Influencia social | 4,17 |
| Condiciones facilitadoras | 4,83 |
| Intención de uso | 4,33 |

El promedio más alto fue el de condiciones facilitadoras, 4,83. La expectativa de esfuerzo, 3,83, fue la dimensión con el promedio más bajo. Las observaciones del recorrido y los comentarios señalan dificultades de orientación y legibilidad. El resumen recibido contiene promedios por dimensión, sin respuestas por afirmación ni confirmación de la redacción aplicada de ED1 y ED2.

Comentarios textuales del formulario:

- U01 · «nada».
- U02 · «letras un poco pequeñas».
- U03 · «en realidad no es tan dificil, pero cuesta entender el siguiente paso luego de realizar uno».

## Corrección 1 · Orientación durante la compra

**Fundamento.** U03 tardó 240,55 s y tuvo dificultades para encontrar el carrito, reconocer las condiciones del producto y decidir cómo continuar. U01 necesitó una aclaración sobre retiro y despacho. El comentario de U03 y el promedio de expectativa de esfuerzo (3,83) sustentan revisar esos puntos.

**Solución.** El enlace del encabezado dice «Carrito» y muestra el contador de unidades. La confirmación identifica producto y cantidad y ofrece «Ir al carrito». En la ficha también ofrece «Seguir comprando». En el catálogo se conserva la posición al agregar y se mantienen la búsqueda y el filtro al volver de una ficha. «Condiciones del producto» queda visible en un bloque propio. Retiro y despacho se presentan como alternativas simuladas con sus costos y plazos existentes.

**Archivos.** `Header.tsx`, `AddProduct.tsx`, `CartProvider.tsx`, `cart.ts`, `ProductDetail.tsx`, `DeliveryChoices.tsx` y `styles.css`.

**Comprobación técnica.** A 390 y 1366 px se prueba agregar desde tarjeta y ficha, comprobar producto y cantidad, abrir el carrito, volver a la tarjeta del catálogo filtrado e impedir altas de productos agotados o fuera de oferta. El acceso al carrito sigue disponible cuando se alcanza el stock.

**Comprobación pendiente por el equipo.** Con Onda Limón, repetir la identificación de condiciones, el alta de una unidad y la llegada al carrito. Preguntar qué modalidad elegirían y por qué. Registrar comprensión, ayudas y dificultades. El efecto sobre la orientación de participantes se evaluará en esa comprobación.

## Corrección 2 · Lectura y ajuste de cantidades

**Fundamento.** U02 señaló que las letras eran «un poco pequeñas». U03 tuvo problemas para identificar las condiciones. La facilidad de uso (4,17) y la expectativa de esfuerzo (3,83) contextualizan la revisión de textos y controles.

**Solución.** Los textos relevantes de catálogo, ficha y carrito apuntan a 1 rem y los controles principales a una altura mínima de 3 rem. Los botones de compra se alinean por fila. Los botones de cantidad ajustan la cantidad confirmada y actualizan subtotal y total de inmediato. Un paso disponible sustituye el borrador manual pendiente. «Actualizar» o Enter valida el borrador. La cantidad confirmada se mantiene ante entradas inválidas. Los límites son 1 y el stock disponible, y «Eliminar» sigue como acción independiente.

**Archivos.** `styles.css`, `CartView.tsx`, `CartProvider.tsx` y `cart.ts`. Las tarjetas existentes reutilizan `AddProduct.tsx`.

**Comprobación técnica.** A 390 y 1366 px se comprueban lectura, contraste, foco, ausencia de desbordamiento, altura de controles y totales. Con Onda Limón en retiro, el total pasa de $1.190 a $2.380 al aumentar de una a dos unidades. La suite también comprueba límites, validación manual y despacho.

**Comprobación pendiente por el equipo.** Leer la ficha y el carrito, cambiar de una a dos unidades y verificar el subtotal. Probar una cantidad manual inválida y luego un paso disponible. Registrar dificultades en los dispositivos de la sesión.

## Evidencia técnica anterior y posterior

Las capturas se regeneraron en Chromium con Onda Limón a 390 × 844 y 1366 × 900 px. Los archivos del equipo `ficha_antes.webp`, `despuesdeagregar_antes.webp`, `catalogo_antes.webp` y `carrito_antes.webp` se conservan como evidencia independiente. Esos originales no se aportaron al entorno de Codex.

Las rutas son relativas al checkout. Sustituye `{390px,1366px}` por el ancho correspondiente.

| Recorrido | Antes · `4572999` | Después · `d14b1f0` |
| --- | --- | --- |
| Ficha | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_1_ficha_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_1_ficha_despues.png` |
| Agregado | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_1_agregado_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_1_agregado_despues.png` |
| Catálogo sin alcohol | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_2_catalogo_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_2_catalogo_despues.png` |
| Carrito con una unidad | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_2_carrito_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_2_carrito_despues.png` |
| Carrito con dos unidades | | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_2_carrito_2unidades_despues.png` |

El [registro técnico](../entrega/verificacion-tecnica.md) contiene la comparación de tamaños y la ejecución automatizada. Las capturas y mediciones se guardan fuera de Git.

## Recorrido de comprobación manual

1. Ejecuta `npm run dev`, abre la URL de Vite y fija el viewport en 390 o 1366 px. En el catálogo, elige «Sin alcohol» y busca «limón». Abre Onda Limón y localiza «Condiciones del producto».
2. Agrega una unidad y comprueba «Agregaste Onda Limón», la cantidad y el contador de «Carrito». Pulsa «Seguir comprando» para volver a la tarjeta con los filtros aplicados. Agrega desde la tarjeta y comprueba que la página mantiene su posición. Abre el carrito desde la confirmación.
3. Deja una unidad con «−» y retiro. Comprueba $1.190. Pulsa «+» y comprueba $2.380. Elige despacho y comprueba $5.370. Prueba una entrada inválida con «Actualizar», luego un paso disponible. Elimina la línea y repite la compra simulada. Recarga la confirmación para comprobar que puedes consultar el pedido.
4. Abre `/?evaluacion=ab` y prueba las dos variantes de «Ver catálogo». Abre la portada habitual para comprobar que muestra el botón blanco y que oculta el selector.
