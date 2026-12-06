# La Previa

Tienda académica para una botillería chilena. Incluye logotipo oficial, 14 productos ficticios en cuatro categorías, carrito, checkout simulado y recuperación de pedidos locales. Hay 12 productos comprables, uno agotado y uno fuera de oferta.

## Ejecutar en local

Requiere Node.js 20.19 o posterior dentro de la rama 20, o Node.js 22.12 o posterior, y npm.

```sh
npm ci
npm run dev
```

Abre la URL que muestra Vite (habitualmente http://localhost:5173). En PowerShell, si la política de ejecución bloquea npm, usa `npm.cmd` en los mismos comandos.

Ejecuta `npm ci` al preparar el proyecto o cuando cambien las dependencias. En Windows, detén el servidor de desarrollo antes de reinstalarlas para liberar los binarios en uso.

```sh
npm run build
npm run preview
```

`build` comprueba tipos y genera el sitio estático en `dist/`. `preview` sirve ese resultado localmente.

## Pruebas

Ejecuta `npm run test:unit` para comprobar las reglas del carrito y los totales sin abrir un navegador. Con Google Chrome instalado, ejecuta `npm test` para compilar el proyecto y correr también las pruebas de extremo a extremo. Estas sirven `dist/` en el puerto 4173 y cierran el servidor al terminar. Si ya compilaste, puedes repetirlas con `npm run test:e2e`.

Playwright ejecuta los mismos recorridos a 390 y 1366 píxeles. Las pruebas cubren catálogo, fichas, teclado, contraste, stock, carrito, totales, validación del checkout y recuperación de pedidos al recargar. La [matriz de trazabilidad](docs/trazabilidad.md) registra las verificaciones de esta etapa.

El [workflow de GitHub Actions](.github/workflows/ci.yml) está configurado para ejecutar `npm ci`, comprobar Google Chrome y correr `npm test` con Node.js 22 en cada push y pull request. La [matriz](docs/trazabilidad.md#diagnóstico-de-github-actions) registra el fallo de arranque alojado y los pasos de diagnóstico. La ejecución local sigue siendo reproducible.

## Arquitectura

```text
public/images/             Portada e ilustraciones de los envases
src/
  components/Header.tsx    Marca, navegación y contador del carrito
  data/
    products.json          Catálogo ficticio editable
    demoCatalog.ts         Adaptador JSON con validación de datos e IDs
    demoDelivery.ts        Modalidades ficticias con costos y plazos
    localOrderRepository.ts Adaptador de pedidos para localStorage
  features/catalog/
    products.ts            Contrato de catálogo, búsqueda y formato CLP
    Catalog.tsx            Búsqueda, filtros y resultados
    ProductCard.tsx        Tarjeta enlazada a la ficha
    ProductDetail.tsx      Ficha, disponibilidad y acción de agregar
    ProductImage.tsx       Imagen compartida entre ficha y tarjeta
  features/cart/
    AddProduct.tsx         Acción compartida por tarjetas y fichas
    cart.ts                Reglas de stock y operaciones sobre el carrito
    CartProvider.tsx       Estado de carrito compartido en memoria
    CartView.tsx           Líneas editables, opciones de entrega y resumen
    totals.ts             Cálculos independientes de React en CLP enteros
  features/checkout/      Formulario, validación, dominio del pedido y confirmación
  main.tsx                 Carga del catálogo y navegación por fragmentos
  styles.css               Tailwind y estilos del sitio
tests/                     Pruebas de extremo a extremo y unitarias
docs/trazabilidad.md       Matriz de evaluación y verificación
```

Las fichas tienen enlaces directos como `/#producto/brava-lager`. Al volver desde una ficha se conservan la búsqueda y el filtro de la sesión, y se restaura el foco en la tarjeta si sigue visible.

`CatalogRepository.list()` define la lectura asíncrona del catálogo. Un adaptador HTTP futuro podrá implementar ese contrato y resolver sus propias URLs de imágenes. El adaptador de demostración lee el JSON local y rechaza registros con identificadores duplicados, campos obligatorios inválidos o precios y existencias fuera de rango.

El catálogo separa la habilitación del producto (`available`) de las existencias (`stock`). Un producto habilitado con cero unidades se muestra agotado. Un producto fuera de oferta permanece visible con su estado y queda inhabilitado para el carrito.

El carrito se abre en `/#carrito`. Agrupa las unidades por identificador y valida cada operación contra el catálogo cargado. Ajusta la cantidad con **−** y **+** o escribe un entero de 1 al stock disponible y confirma con **Actualizar** o Enter. Un paso con **−** o **+** parte de la cantidad confirmada y sustituye cualquier borrador pendiente. Un intento inválido conserva la cantidad confirmada y los importes. El retiro es la modalidad inicial. El carrito y la modalidad elegida se conservan durante la navegación y se reinician al recargar.

Los importes se calculan como enteros en pesos chilenos. Para modificar el costo fijo o el plazo ficticio, edita `src/data/demoDelivery.ts`. Una integración comercial deberá calcular y validar precios, inventario y entrega en el servidor.

## Demostrar una compra y recuperar el pedido

1. Agrega productos y abre **Ir al checkout** desde el carrito.
2. Usa el nombre `Cliente Demo` y el correo `cliente@example.com`. Si seleccionas despacho, usa `Calle de prueba 123`. Confirma la declaración de 18 años o más para la prueba.
3. Selecciona **Confirmar compra simulada**. La confirmación muestra el número, el estado y el aviso de que no se realizó un cobro.
4. Recarga en la misma dirección o usa **Consultar pedido** desde el pie de página e introduce el número completo.

El formulario se mantiene en memoria durante los errores. El adaptador guarda en `localStorage` un pedido versionado bajo `la-previa:pedido:v1:<número>` y valida su estructura y montos al recuperarlo. Los pedidos conservan precios y plazos de la compra aunque cambie el catálogo. Nombre, correo, dirección y declaración de edad quedan fuera del registro persistido.

Los pedidos son específicos del navegador, perfil y origen. Pueden perderse al borrar datos del sitio y pueden ser alterados por quien tenga acceso a ese almacenamiento. El adaptador permite sustituirlo por una API sin cambiar el formulario. Una integración real requerirá controles de acceso, verificación de edad y validación de precio e inventario en servidor.

La [bitácora de IA](docs/bitacora-ia.md) registra las decisiones y verificaciones de esta etapa.

## Recomendaciones

El catálogo enlaza a **Ver recomendaciones por perfil**, donde se pueden alternar dos preferencias ficticias. Las fichas ofrecen productos relacionados del mismo grupo. Ambos recorridos filtran activos con stock y enlazan a las fichas del catálogo. La [guía de aprendizaje automático](ml/README.md) explica cómo regenerar el dataset, entrenar los modelos y verificar las salidas con Python y scikit-learn. La tienda consume el JSON generado.

## Entrega, ayuda y campañas

- **Entrega y postventa** `/#entrega` está enlazada desde el carrito y el pie de página. Muestra los costos y plazos simulados del checkout, la ubicación de retiro, la cobertura confirmada en Santa Juana y un procedimiento de postventa para la simulación académica.
- **Ayuda y contacto** `/#ayuda` presenta los horarios y enlaces del negocio para llamadas, WhatsApp, correo y Google Maps, además del formulario ficticio. Prueba con el motivo `Retiro` y el mensaje `¿Cómo pruebo el retiro de un pedido ficticio?`. El formulario entrega un código local y conserva los campos si falla el almacenamiento.
- **Condiciones y privacidad** `/#politicas` distingue la administración académica del negocio e informa el alcance de la demostración. Documenta el cambio de vigencia de la reforma de protección de datos al 15 de octubre de 2027 conforme a la Ley 21.855.
- **Campañas de La Previa** `/#campanas` presenta dos piezas capturables y enlazadas al catálogo y a la ficha de Onda Tónica Original.

Los datos comerciales reales se mantienen en [business.ts](src/data/business.ts). El catálogo, los precios y el stock son de demostración. Los montos y plazos de ejemplo se mantienen en [demoDelivery.ts](src/data/demoDelivery.ts). Los pedidos académicos no generan reservas, pagos ni solicitudes al negocio.

Consulta el [diagrama de arquitectura y riesgos](docs/arquitectura.md), la [operación y las fuentes oficiales](docs/operacion-comercial.md) y la [estrategia de campañas](docs/marketing.md). La suite [operations.spec.ts](tests/operations.spec.ts) verifica navegación, datos comerciales y enlaces, ambas modalidades hasta la recuperación del pedido, registro local y destinos de campañas. Deja capturas a 390 y 1366 px bajo `test-results/`.

## Validación con usuarios

La [guía de sesión](docs/validacion/guia-de-sesion.md) prepara las tareas para U01, U02 y U03. Para ensayar el [protocolo A/B](docs/validacion/prueba-ab.md), abre `/?evaluacion=ab` y busca «Evaluación A/B» en el pie de la portada. La versión A de **Ver catálogo** tiene fondo transparente, texto blanco y contorno blanco. La B tiene relleno blanco y texto verde oscuro, con el mismo contorno. El selector cambia la versión sin recargar. Sin el parámetro, la portada muestra el botón blanco habitual y oculta el selector.

Las sesiones con U01, U02 y U03 usaron `4572999`. En la [prueba A/B](docs/validacion/prueba-ab.md) se eligió B por su menor promedio y mediana. El [registro de correcciones](docs/validacion/correcciones.md) documenta los resultados funcionales, los promedios TAM/UTAUT y las mejoras de orientación y legibilidad. El equipo realizó primero una comprobación parcial de las correcciones. Después, U01–U03 repitieron la compra completa en la versión corregida y los tres la terminaron sin ayuda. La media pasó de 121,20 a 37,44 s, una reducción descriptiva del 69,11 % que también puede reflejar familiarización. El [cuestionario](docs/validacion/cuestionario-tam-utaut.md) y la [plantilla Excel](docs/validacion/resultados-tam-utaut.xlsx) se conservan como instrumentos.

`npm test` verifica ambas variantes y el recorrido de compra a 390 y 1366 px. Las capturas del navegador quedan en `test-results/`. Las copias de trabajo de los instrumentos se guardan en `docs/validacion/resultados-locales/`, fuera de Git.

## Entrega académica

La [matriz de trazabilidad](docs/trazabilidad.md) resume los requisitos de la pauta de INACAP y la evidencia disponible. La copia local de la pauta, cuando se dispone de ella, se guarda en `docs/referencias/` y queda excluida de Git.

El equipo está integrado por Juan José Bossa Canto, Ricardo Andrés Labra Parra y Giuliana Ayline Salazar Martínez. El [LEEME](docs/entrega/LEEME.md) identifica los productos finales y cómo actualizar la carpeta provisional en Windows. El [registro técnico](docs/entrega/verificacion-tecnica.md) documenta 86 pruebas automatizadas locales acumuladas: 83 web desde el repositorio sobre `c975fbb` y 3 de Python desde la carpeta de entrega. Las diez comprobaciones manuales desde esa carpeta también se aprobaron.

El cierre académico pasa a la preparación del PPTX y el ZIP definitivos, el reparto de la exposición y el ensayo. El [inventario](docs/entrega/evidencias.md) conserva las referencias a los registros locales de la Etapa 12 y las confirmaciones docentes que quedan abiertas.
