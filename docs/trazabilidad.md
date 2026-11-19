# Trazabilidad de la Evaluación 3 de E-Commerce

Fuente principal: INACAP, *Evaluación 3 de E Commerce — Proyecto integral de una tienda online funcional*, Unidad III, 8 páginas. La copia de consulta del equipo se conserva en `docs/referencias/U3_EV3_E-commerce.pdf` y se excluye de Git. Las referencias de página permiten contrastar cada criterio con el original.

**Implementado y verificado** significa que existe evidencia para el requisito descrito. **Parcial** identifica una parte comprobada y la evidencia faltante. **Pendiente** indica que falta implementación, verificación o un entregable. Los casos pendientes se describen como pruebas futuras.

## Funcionamiento de la compra · p. 2

| ID | Requisito | Archivos responsables | Prueba o evidencia | Estado |
| --- | --- | --- | --- | --- |
| F01 | Inicio con marca, propuesta de valor y acción principal que lleva al catálogo. | [main.tsx](../src/main.tsx), [Header.tsx](../src/components/Header.tsx) | Suite de tienda: marca, descripción de la oferta y enlace principal. El recorrido con teclado abre el catálogo. | Implementado y verificado |
| F02 | Catálogo con al menos 12 ítems comprables en tres categorías, con datos e imágenes coherentes. | [products.json](../src/data/products.json), [demoCatalog.ts](../src/data/demoCatalog.ts), [Catalog.tsx](../src/features/catalog/Catalog.tsx), [ProductCard.tsx](../src/features/catalog/ProductCard.tsx) | Suite de tienda: 12 fichas y cuatro categorías, con identificadores e imágenes únicos. El JSON tiene 10 ítems disponibles con stock, uno agotado y uno fuera de oferta. Falta acreditar 12 comprables simultáneamente o confirmar con el docente que cuentan los ítems temporalmente indisponibles. | Parcial |
| F03 | Búsqueda con resultados correctos, filtro pertinente y mensaje útil sin coincidencias. | [products.ts](../src/features/catalog/products.ts), [Catalog.tsx](../src/features/catalog/Catalog.tsx) | Suite de tienda: búsqueda sin tildes, combinación con categoría, recuento, mensaje vacío y restablecimiento. | Implementado y verificado |
| F04 | Ficha con imagen, descripción, precio en CLP, disponibilidad, condiciones y acción de agregar. | [ProductDetail.tsx](../src/features/catalog/ProductDetail.tsx), [ProductImage.tsx](../src/features/catalog/ProductImage.tsx), [AddProduct.tsx](../src/features/cart/AddProduct.tsx) | Suite de tienda: 12 fichas, datos, imágenes y alta por teclado con confirmación. Suite de carrito: alta desde ficha y catálogo, y bloqueo de agotados. | Implementado y verificado |
| F05 | Agregar, editar cantidades y eliminar. Impedir cantidades negativas o superiores a la disponibilidad. | [cart.ts](../src/features/cart/cart.ts), [CartProvider.tsx](../src/features/cart/CartProvider.tsx), [CartView.tsx](../src/features/cart/CartView.tsx), [AddProduct.tsx](../src/features/cart/AddProduct.tsx) | Suite de carrito y unitarias de carrito: repetidos, edición válida, rechazo de cero, negativos, fracciones y exceso de stock, eliminación, vaciado y estado vacío. | Implementado y verificado |
| F06 | Mostrar subtotal y costo de entrega por separado. Actualizar el total al cambiar cantidad o modalidad. | [totals.ts](../src/features/cart/totals.ts), [demoDelivery.ts](../src/data/demoDelivery.ts), [CartView.tsx](../src/features/cart/CartView.tsx) | Suite de carrito y unitarias de totales: subtotal por línea, retiro, despacho, total actualizado y carrito vacío sin cargo de entrega. | Implementado y verificado |
| F07 | Checkout que valide campos obligatorios, datos inválidos y carrito vacío, con mensajes que expliquen cómo corregirlos y conserven los datos ya introducidos. | Por implementar | Probar envío válido, campo omitido o inválido y carrito vacío. Comprobar que los valores ingresados sobreviven a los errores. | Pendiente |
| F08 | Confirmación con número de pedido y resumen persistido. Al recargar se conservan ítems, cantidades, total, modalidad y estado. | Por implementar | Generar un pedido de prueba, recargar y comparar número e información completa. | Pendiente |
| Compra de prueba | Recorrido completo con pago de prueba o simulador identificado y confirmación explícita de que no hubo cobro real. La entrega puede simularse con costo, plazo y pedido registrados. | Carrito y modalidades en F05–F06. Pago y pedido por implementar. | Importes y plazos verificados. Falta ejecutar la compra completa y verificar el aviso en la confirmación. | Parcial |

La pauta permite un negocio real o ficticio. La adaptación de cupos, reservas o acceso digital aplica a servicios y productos digitales. Las cuentas de cliente y el panel administrativo son opcionales.

## Negocio, experiencia y decisiones visuales · pp. 2–3

| Requisito | Evidencia disponible y siguiente verificación | Estado |
| --- | --- | --- |
| Definir la necesidad del cliente, la propuesta de valor y el modelo de comercio electrónico. Explicar la mejora del canal digital y comparar una decisión con un caso trabajado en clases, preservando la identidad propia. | [Portada](../src/main.tsx) y [README](../README.md) presentan la tienda y la oferta. Falta justificar cliente, modelo, mejora y comparación de aula como evidencia del equipo. | Parcial |
| Completar la misma compra a 390 y 1366 px. Revisar menús, fichas, formularios, carrito y confirmación, con controles independientes de hover y sin desborde horizontal. | Suites de tienda y carrito en ambos anchos. Falta repetir el recorrido con formulario y confirmación. | Parcial |
| Etiquetas claras, foco visible, recorrido por teclado y estados de carga, vacío, error y confirmación. Comunicar estados con texto además de color. | Pruebas de teclado y foco, fichas inexistentes, errores de cantidad, confirmación de alta y carrito vacío. El indicador de carga existe en [main.tsx](../src/main.tsx) y falta probarlo de forma dirigida, así como verificar los estados del checkout y del pedido. | Parcial |
| Contraste de texto y fondo de al menos 4,5:1 en tres combinaciones, incluida la acción principal. | Suite de tienda: acción principal 14,22:1, aviso de edad 13,41:1 y texto secundario de la tarjeta 8,78:1. | Implementado y verificado |
| Justificar paleta, jerarquía, acción de compra y confianza/carga de información. Relacionarlas con atención, percepción, elección y confianza en la tarea. | [Estilos](../src/styles.css) y capturas permiten identificar el lima de marca y acción `#D3FF61`, fondo `#101713`, texto `#F3F6F1` y texto de acción `#17230E`. El titular y CTA preceden al catálogo. Precio, condiciones y entrega se exponen en sus vistas. Falta justificar las cuatro decisiones para el público y aportar evidencia de ayuda. Evitar atribuir efectos automáticos a los colores. | Parcial |
| Comparación A/B de un solo cambio con el resto de la pantalla constante. Tres personas externas hacen la misma tarea en ambas versiones y se alterna el orden. | Falta registrar código, orden, versión, resultado, tiempo aproximado, dificultad o comentario y justificación de la versión elegida. La comparación evalúa usabilidad y percepción. | Pendiente |
| Identificar los datos ficticios y evitar escasez, temporizadores, reseñas, ventas o certificaciones inventadas presentadas como reales. | Catálogo, fichas y carrito identifican la demostración. Las suites comprueban los avisos del catálogo y las fichas. La revisión se extiende a campañas y a las pantallas futuras. | Parcial |

## Arquitectura, operación, seguridad y ética · p. 4

| Requisito | Evidencia disponible y siguiente verificación | Estado |
| --- | --- | --- |
| Diagrama de componentes utilizados, incluyendo interfaz, lógica, datos, recomendación y alojamiento. Explicar almacenamiento de catálogo y conservación del pedido. | [README](../README.md) documenta React/Vite, lógica de carrito, JSON local y estado en memoria. Faltan el diagrama final, los modelos y la persistencia del pedido. | Parcial |
| Demostración mediante enlace o entorno local reproducible, operativo el 9 de diciembre. Identificar como propuesta cualquier alojamiento futuro. | Instrucciones locales en [README](../README.md) y ejecución de producción con Playwright. Falta validar la versión final de entrega. Un dominio, hosting o suscripción de IA de pago son opcionales. | Parcial |
| Si se usa persistencia local, limitarla a datos ficticios, declarar su alcance y recuperar el pedido al recargar. | Se documenta que el carrito actual vive en memoria. Falta persistir y recuperar el pedido de prueba, y documentar que el mecanismo local no protege datos personales reales. | Pendiente |
| Dos piezas de campaña, una para atraer y otra para orientar. Especificar público, mensaje, llamada a la acción, destino concreto y recorrido hasta producto o categoría. | Faltan ambas piezas y los recorridos comprobados. Publicar en una red social real es opcional. | Pendiente |
| Diferenciar social commerce como compra desde una plataforma social y social selling como atención comercial. Preparar una respuesta a consulta y un indicador calculable. | Faltan la respuesta y el indicador con su fórmula y observación, como visitas a producto desde campaña divididas por clics. | Pendiente |
| Dos modalidades pertinentes, con costo, plazo, total actualizado y modalidad conservada en la confirmación. | [Datos de entrega](../src/data/demoDelivery.ts) y suite de carrito verifican retiro y despacho, sus plazos y el total. Falta recuperar la modalidad guardada en la confirmación. | Parcial |
| Información accesible de entrega, cambios o cancelación y canal de ayuda. Explicar cómo se envía o registra la consulta y confirmar solo si se registró o envió. | Costos, plazos y condiciones de producto visibles. Faltan las condiciones de postventa y un canal de ayuda verificable. | Parcial |
| Datos ficticios y validación de entradas. Mantener contraseñas y claves API fuera del código. Si se incorpora backend, validar allí precio, disponibilidad y pedido. | Catálogo de demostración, [.gitignore](../.gitignore) y pruebas de cantidades y stock. Falta la validación de F07 y revisar secretos en los archivos finales. La validación en servidor aplica al incorporar backend. | Parcial |
| Presentar dos riesgos de arquitectura, medidas aplicadas y límites del prototipo local. | Riesgos identificados: cantidades incompatibles con el inventario, mitigadas con validación de stock, y exposición de secretos locales, reducida con exclusiones de Git. El estado en memoria se pierde al recargar. Falta verificar las medidas en el flujo final y documentarlas en la evidencia de arquitectura. | Parcial |
| Informar quién responde por el sitio, precio total, condiciones y finalidad de los datos. Identificar normativa chilena aplicable al 9 de diciembre, incluidos derechos del consumidor y la reforma de datos personales de la Ley 21.719 indicada por la pauta. | Precio y condiciones comprobados en fichas y carrito. Faltan responsable, finalidad y evidencia normativa con fuentes vigentes a la fecha de evaluación. | Parcial |

## Aprendizaje automático y uso crítico de IA · p. 5

| Requisito | Evidencia que falta | Estado |
| --- | --- | --- |
| Ejecutar un componente supervisado y otro de agrupamiento no supervisado. Entender y documentar sus entradas y salidas. | Ambos modelos ejecutables y explicables por el equipo, con sus resultados verificables. | Pendiente |
| Identificar los datos sintéticos, describir cómo se generaron y conservarlos en la entrega. | Dataset, método de generación y alcance didáctico. Los resultados sintéticos no validan preferencias de clientes reales. | Pendiente |
| Vincular resultados con los identificadores del catálogo, consumir las salidas y actualizar recomendaciones para dos perfiles o preferencias. Respetar la disponibilidad. | Existen IDs en [products.json](../src/data/products.json). Falta demostrar la integración, los dos perfiles, el cambio de resultados y el manejo de agotados. Si se usa notebook, entregar salidas exportadas y pasos para regenerarlas. | Pendiente |
| Bitácora de al menos cinco intervenciones de IA, con fecha, herramienta, objetivo o prompt, resultado, decisión y prueba. Incluir una salida modificada y otra descartada, evidencia de la corrección y responsable de revisión. | Falta la bitácora, las fuentes externas y la comprobación documentada de textos, imágenes, precios y código. Cada integrante debe poder explicar el resultado. | Pendiente |

## Adopción y verificación final · p. 6

| Requisito | Evidencia disponible y siguiente verificación | Estado |
| --- | --- | --- |
| Validar la versión final con tres personas externas al equipo, mayores de 18 años y voluntarias. Usar los códigos U01, U02 y U03 sin divulgar nombres ni contacto. Pueden ser las mismas personas de A/B. | Falta observar a cada persona al buscar un ítem adecuado, revisar condiciones, agregar, cambiar cantidad, escoger modalidad y finalizar un pedido. Registrar éxito, duración aproximada, ayuda y dificultad. | Pendiente |
| Aplicar TAM y UTAUT con las 14 afirmaciones de Evaluación 2 adaptadas a La Previa, escala de 1 a 5 y dos ítems por dimensión. | Adjuntar cuestionario aplicado y respuestas anónimas de utilidad, facilidad de uso, expectativa de desempeño, expectativa de esfuerzo, influencia social, condiciones facilitadoras e intención de uso. | Pendiente |
| Promediar primero los dos ítems por usuario y luego los resultados de cada una de las siete dimensiones. Interpretar una fortaleza y dos dificultades con las observaciones. | Falta tabla de promedios e interpretación descriptiva. Los tres casos no se generalizan ni requieren contrastes de significancia o una encuesta de 20 personas. | Pendiente |
| Implementar dos correcciones derivadas de tareas, comentarios o A/B y comprobarlas. | Faltan, para cada corrección, la captura anterior, el cambio, la captura posterior y la comprobación del resultado. | Pendiente |
| Repetir una compra normal y otra con error de formulario. Verificar totales y disponibilidad, recargar el pedido y repetir en móvil. | Totales, stock y recorridos de catálogo/carrito comprobados. Faltan checkout, error de formulario, persistencia y repetición de compra completa. | Parcial |
| Verificar destinos de campaña, ayuda y políticas. Ejecutar ambos modelos y cotejar las salidas con la tienda. | Faltan las superficies y sus comprobaciones. | Pendiente |
| Probar el acceso desde otro equipo o siguiendo el LEEME. Conservar lista con caso, resultado esperado, obtenido y estado final. | [README](../README.md), suites reproducibles y registro de esta etapa. Falta la verificación final del paquete y el registro de todos los casos. Una captura o un video sirven como respaldo del sitio ejecutable. | Parcial |

## Entrega, demostración y evaluación · pp. 1, 7–8

| Requisito | Evidencia disponible y entregable final | Estado |
| --- | --- | --- |
| Trabajo en equipo de tres integrantes y tienda con compra ficticia completa, sin cobros reales. Entrega del sitio ejecutable y evidencias antes de presentar el miércoles 9 de diciembre de 2026. | Prototipo ejecutable hasta el carrito. Faltan documentar la organización del equipo y preparar la versión final para el ambiente de aprendizaje. La pauta no exige un informe extenso. | Parcial |
| `PROYECTO_ECOMMERCE_APELLIDOS.ZIP` con fuente o exportación editable, catálogo, datos, modelos o notebook, salidas y LEEME de ejecución con datos de prueba. | Código, catálogo y README disponibles. Faltan modelos, salidas, datos de la compra final y empaquetado. Incluir enlace e instrucciones de acceso si existe. Para plataformas sin exportación, mantener acceso editable de revisión y entregar datos y configuración. | Parcial |
| `PRESENTACION_ECOMMERCE_APELLIDOS.PPTX` de hasta 10 diapositivas. | Falta cubrir negocio, arquitectura, decisiones visuales, recorrido, marketing y operación, modelos, validación, correcciones y conclusión. | Pendiente |
| Carpeta `EVIDENCIAS_ECOMMERCE_APELLIDOS` dentro del ZIP. | Hay pruebas funcionales parciales y capturas. Integrar paleta y contrastes, A/B, cuestionario y respuestas anónimas, siete promedios, dos correcciones, pruebas funcionales completas, bitácora de IA y fuentes. | Parcial |
| Demostración funcional de hasta 15 minutos por equipo y defensa individual. La versión mostrada debe coincidir con la entregada y funcionar sin botones o enlaces pendientes. | Falta ensayar y realizar la presentación, demostrar el flujo completo y responder preguntas individuales. | Pendiente |

La pauta propone hitos para el 18 de noviembre (negocio, cliente, modelo, recorrido y equipo), el 25 de noviembre (catálogo, fichas, carrito y primera compra de prueba), el 2 de diciembre (integración, pruebas y correcciones) y el 9 de diciembre (entrega y demostración).

La p. 8 menciona una rúbrica de cinco niveles y muestra los criterios y puntajes. La p. 1 y la suma de los criterios indican 80 puntos grupales y 20 individuales. La fila de total indica «90 + 10», discrepancia por confirmar con el docente. El desglose grupal es negocio (5), arquitectura (5), compra (15), experiencia y móvil (10), neuromarketing (10), adopción (5), marketing social (5), recomendaciones (10), seguridad y ética (5), entrega y postventa (5), y uso crítico de IA y entrega (5). La defensa individual aporta 20. La exigencia es del 60 %.

## Registro de pruebas

Las suites de [tienda](../tests/storefront.spec.ts) y [carrito](../tests/cart.spec.ts) se ejecutan sobre la compilación de producción en Chrome. Las unitarias de [carrito](../tests/unit/cart.spec.ts) y [totales](../tests/unit/totals.spec.ts) ejecutan la lógica pura sin navegador. El [workflow](../.github/workflows/ci.yml) corre en cada push y pull request con Node.js 22 y comprueba Google Chrome antes de correr las pruebas.

| Caso | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- |
| Compilación de producción | TypeScript y Vite generan `dist/`. | `npm test` completó la comprobación de tipos y la compilación local con Vite. | Aprobado |
| Pruebas unitarias | Cantidades inválidas y exceso de stock conservan el carrito. El subtotal y la entrega se calculan correctamente para ambos modos y para el carrito vacío. | 10 de 10 casos aprobados, seis de carrito y cuatro de totales. | Aprobado |
| Pruebas en Chrome | Catálogo y carrito operan a 390 y 1366 px con teclado, sin desbordamiento y con el total actualizado. | 20 de 20 casos aprobados, 10 por resolución. Tres Brava Lager a $2.190 dieron $6.570 de subtotal y $9.560 con despacho de $2.990. | Aprobado |
| Compra final y adopción | Checkout válido y con errores, pedido recuperable, verificación de integraciones y evidencias de usuarios. | Fuera del alcance de esta revisión. | Pendiente |
