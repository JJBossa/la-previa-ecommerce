# Etapa 9 · Correcciones derivadas de la validación

Tres personas externas al equipo, U01, U02 y U03, probaron la versión [`4572999`](https://github.com/JJBossa/la-previa-ecommerce/commit/45729996092a536901a0421711d8fcc61241035c). Los registros de compra indican computador y resolución de 1920 × 1080. El medio específico de interacción no consta en el resumen disponible. Google Forms registró las respuestas el 6 de diciembre de 2026. No constan horas de inicio o término de las tareas. La implementación posterior es [`d14b1f0`](https://github.com/JJBossa/la-previa-ecommerce/commit/d14b1f0c65c6825485d3945cf7b230e61dd5338e), en la rama `fix/etapa-9-correcciones-validacion-usuarios`.

## Compra completa original

| Código | Resultado | Tiempo | Observación y ayuda |
| --- | --- | ---: | --- |
| U01 | Completa | 55,00 s | Requirió aclaración sobre las modalidades de entrega. |
| U02 | Completa | 68,06 s | Observación y ayuda durante la tarea sin registro en el resumen recibido. |
| U03 | Completa | 240,55 s | Le costó encontrar el carrito, identificar las condiciones del producto y comprender el siguiente paso. Ayuda específica sin registro en el resumen recibido. |

**Resultado funcional.** 3/3 compras completas. Promedio de 121,20 s y mediana de 68,06 s.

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

El promedio más alto fue el de condiciones facilitadoras, 4,83. La expectativa de esfuerzo, 3,83, fue la dimensión con el promedio más bajo. La expectativa de esfuerzo (3,83/5) se vincula con la orientación, y la facilidad de uso (4,17/5) con la legibilidad y claridad de los controles. El equipo facilitó las respuestas codificadas por ítem para cotejar los siete promedios. La [redacción aplicada](cuestionario-tam-utaut.md) registra ED1 y ED2. La hoja de trabajo con respuestas individuales permanece fuera de Git.

Comentarios textuales del formulario:

- U01 · «nada».
- U02 · «letras un poco pequeñas».
- U03 · «en realidad no es tan dificil, pero cuesta entender el siguiente paso luego de realizar uno».

## Corrección 1 · Orientación durante la compra

**Fundamento.** U03 tardó 240,55 s y tuvo dificultades para encontrar el carrito, reconocer las condiciones del producto y decidir cómo continuar. U01 necesitó una aclaración sobre retiro y despacho. El comentario de U03 y el promedio de expectativa de esfuerzo (3,83) sustentan revisar esos puntos.

**Solución.** El enlace del encabezado dice «Carrito» y muestra el contador de unidades. La confirmación identifica producto y cantidad y ofrece «Ir al carrito». En la ficha también ofrece «Seguir comprando». En el catálogo se conserva la posición al agregar y se mantienen la búsqueda y el filtro al volver de una ficha. «Condiciones del producto» queda visible en un bloque propio. Retiro y despacho se presentan como alternativas simuladas con sus costos y plazos existentes.

**Archivos.** `Header.tsx`, `AddProduct.tsx`, `CartProvider.tsx`, `cart.ts`, `ProductDetail.tsx`, `DeliveryChoices.tsx` y `styles.css`.

**Comprobación técnica.** A 390 y 1366 px se prueba agregar desde tarjeta y ficha, comprobar producto y cantidad, abrir el carrito, volver a la tarjeta del catálogo filtrado e impedir altas de productos agotados o fuera de oferta. El acceso al carrito sigue disponible cuando se alcanza el stock.

**Comprobación parcial posterior.** U01 comprendió las modalidades de entrega sin dificultad ni ayuda. U03 mostró una mejora parcial en orientación y ajuste de cantidades, sin ayuda. El alcance se detalla en el registro posterior.

## Corrección 2 · Lectura y ajuste de cantidades

**Fundamento.** U02 señaló que las letras eran «un poco pequeñas». U03 tuvo problemas para identificar las condiciones. La facilidad de uso (4,17) y la expectativa de esfuerzo (3,83) contextualizan la revisión de textos y controles.

**Solución.** Los textos relevantes de catálogo, ficha y carrito apuntan a 1 rem y los controles principales a una altura mínima de 3 rem. Los botones de compra se alinean por fila. Los botones de cantidad ajustan la cantidad confirmada y actualizan subtotal y total de inmediato. Un paso disponible sustituye el borrador manual pendiente. «Actualizar» o Enter valida el borrador. La cantidad confirmada se mantiene ante entradas inválidas. Los límites son 1 y el stock disponible, y «Eliminar» sigue como acción independiente.

**Archivos.** `styles.css`, `CartView.tsx`, `CartProvider.tsx` y `cart.ts`. Las tarjetas existentes reutilizan `AddProduct.tsx`.

**Comprobación técnica.** A 390 y 1366 px se comprueban lectura, contraste, foco, ausencia de desbordamiento, altura de controles y totales. Con Onda Limón en retiro, el total pasa de $1.190 a $2.380 al aumentar de una a dos unidades. La suite también comprueba límites, validación manual y despacho.

**Comprobación parcial posterior.** U02 leyó textos y botones sin dificultad ni ayuda. U03 mostró una mejora parcial en la actividad que incluyó el ajuste de cantidades. La comprobación manual de Onda Limón registró dos unidades a $1.190, subtotal de $2.380, retiro a $0 y total de $2.380.

## Comprobación parcial posterior informada por el equipo

| Código | Actividad | Resultado | Ayuda requerida | Observación |
| --- | --- | --- | --- | --- |
| U01 | Comprensión de modalidades de entrega | Sin dificultades | No | Sin comentario adicional |
| U02 | Legibilidad de textos y botones | Sin dificultades | No | Sin comentario adicional |
| U03 | Orientación y ajuste de cantidades | Mejora parcial | No | «demoró aproximadamente la mitad del tiempo, lo cual es una mejora considerable» |

Tres de tres participantes realizaron estas actividades sin ayuda. Dos de tres lo hicieron sin dificultades y uno de tres mostró una mejora parcial. La observación de U03 es aproximada. Los tiempos exactos, la fecha y la versión puntual de esta comprobación no constan en el resumen. Las actividades fueron parciales y constituyen una instancia intermedia entre la compra original y la compra completa final. La muestra pequeña y la familiarización limitan el alcance de las mejoras observadas.

El equipo también informó una comprobación manual de las correcciones y conserva capturas posteriores de Onda Limón y capturas complementarias de Onda Tónica Original con dos unidades y el stock máximo alcanzado. La auditoría previa del comprimido confirmó las nueve capturas manuales en JPG y el registro posterior. El equipo informó que, después de la auditoría, reorganizó las capturas por problema e incorporó un registro de compra independiente. La hoja «Compra usuarios» del Excel incluye observaciones y asistencia adicionales. Esos detalles forman parte del registro de compra original conservado por el equipo. [Inventario y rutas](../entrega/evidencias.md)

## Compra completa final en la versión corregida

El equipo informó que las mismas tres personas repitieron el recorrido completo en la versión corregida. Esta última sesión documenta el recorrido completo posterior a las correcciones para el apartado 5.1. Se registra por separado de la comprobación parcial y de la compra original.

| Participante | Tiempo inicial | Tiempo posterior | Resultado posterior | Ayuda posterior |
| --- | ---: | ---: | --- | --- |
| U01 | 55,00 s | 32,53 s | Completa | No |
| U02 | 68,06 s | 26,45 s | Completa | No |
| U03 | 240,55 s | 53,33 s | Completa | No |

Las tres compras se completaron sin ayuda y los tres participantes tardaron menos que en su compra original. La media inicial fue de 121,20 s y la final de 37,44 s. La reducción descriptiva del promedio fue del 69,11 %, calculada con los tiempos originales antes de redondear las medias. Las sumas de tiempos fueron 363,61 s en la compra original y 112,31 s en la final.

Se observaron tres personas, todas con experiencia previa en el prototipo. La familiarización puede explicar parte de la reducción, junto con las correcciones. La sesión final no incluye observaciones específicas sobre dificultades. Los tiempos y el registro de ayuda describen el resultado de estos recorridos dentro de ese alcance. Los valores TAM/UTAUT corresponden a la aplicación original.

El equipo preparó `03-validacion-funcional/registro-compra-completa-final.md` para la carpeta local de evidencias. Esta síntesis registra los resultados facilitados por el equipo. [Inventario](../entrega/evidencias.md)

## Evidencia técnica anterior y posterior

Las capturas se regeneraron en Chromium con Onda Limón a 390 × 844 y 1366 × 900 px. Las 18 capturas técnicas y sus dos mediciones JSON se conservan por separado de las capturas manuales JPG que auditó ChatGPT. Los nombres con extensión WebP correspondían a documentación anterior. Las carpetas de destino y los nombres base se detallan en el [inventario de evidencias](../entrega/evidencias.md).

Las rutas son relativas al checkout. Sustituye `{390px,1366px}` por el ancho correspondiente.

| Recorrido | Antes · `4572999` | Después · `d14b1f0` |
| --- | --- | --- |
| Ficha | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_1_ficha_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_1_ficha_despues.png` |
| Agregado | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_1_agregado_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_1_agregado_despues.png` |
| Catálogo sin alcohol | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_2_catalogo_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_2_catalogo_despues.png` |
| Carrito con una unidad | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/antes/correccion_2_carrito_antes.png` | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_2_carrito_despues.png` |
| Carrito con dos unidades | | `docs/validacion/resultados-locales/etapa-9/{390px,1366px}/despues/correccion_2_carrito_2unidades_despues.png` |

El [registro técnico](../entrega/verificacion-tecnica.md) contiene la comparación de tamaños y la ejecución automatizada de la Etapa 9. Las capturas y mediciones se guardan fuera de Git.

## Recorrido de comprobación manual

1. Ejecuta `npm run dev`, abre la URL de Vite y fija el viewport en 390 o 1366 px. En el catálogo, elige «Sin alcohol» y busca «limón». Abre Onda Limón y localiza «Condiciones del producto».
2. Agrega una unidad y comprueba «Agregaste Onda Limón», la cantidad y el contador de «Carrito». Pulsa «Seguir comprando» para volver a la tarjeta con los filtros aplicados. Agrega desde la tarjeta y comprueba que la página mantiene su posición. Abre el carrito desde la confirmación.
3. Deja una unidad con «−» y retiro. Comprueba $1.190. Pulsa «+» y comprueba $2.380. Elige despacho y comprueba $5.370. Prueba una entrada inválida con «Actualizar», luego un paso disponible. Elimina la línea y repite la compra simulada. Recarga la confirmación para comprobar que puedes consultar el pedido.
4. Abre `/?evaluacion=ab` y prueba las dos variantes de «Ver catálogo». Abre la portada habitual para comprobar que muestra el botón blanco y que oculta el selector.
