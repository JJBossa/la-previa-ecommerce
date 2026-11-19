# La Previa

Tienda académica para una botillería chilena. Incluye portada, aviso de mayoría de edad, un catálogo de 12 productos ficticios, fichas individuales y un carrito de demostración en memoria.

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

Con Google Chrome instalado, ejecuta `npm test`. El comando compila el proyecto, sirve `dist/` en el puerto local 4173 y cierra el servidor al terminar. Deja ese puerto disponible para las pruebas.

Playwright ejecuta los mismos recorridos a 390 y 1366 píxeles. Comprueba el ancho del contenido, las columnas de la grilla, tres contrastes de texto, la navegación por teclado, la búsqueda y los filtros, las 12 fichas, los estados de disponibilidad y el límite del carrito.

## Arquitectura

```text
public/images/             Portada e ilustraciones de los envases
src/
  components/Header.tsx    Marca, navegación y contador del carrito
  data/
    products.json          Catálogo ficticio editable
    demoCatalog.ts         Adaptador JSON con validación de datos e IDs
  features/catalog/
    products.ts            Contrato de catálogo, búsqueda y formato CLP
    Catalog.tsx            Búsqueda, filtros y resultados
    ProductCard.tsx        Tarjeta enlazada a la ficha
    ProductDetail.tsx      Ficha, disponibilidad y acción de agregar
    ProductImage.tsx       Imagen compartida entre ficha y tarjeta
  features/cart/
    cart.ts                Reglas de stock y actualización de líneas
    CartProvider.tsx       Estado de carrito compartido en memoria
  main.tsx                 Carga del catálogo y navegación por fragmentos
  styles.css               Tailwind y estilos del sitio
tests/storefront.spec.ts   Pruebas de navegación y compra simulada
```

Las fichas tienen enlaces directos como `/#producto/brava-lager`. Al volver desde una ficha se conservan la búsqueda y el filtro de la sesión, y se restaura el foco en la tarjeta si sigue visible.

`CatalogRepository.list()` define la lectura asíncrona del catálogo. Un adaptador HTTP futuro podrá implementar ese contrato y resolver sus propias URLs de imágenes. El adaptador de demostración lee el JSON local y rechaza registros con identificadores duplicados, campos obligatorios inválidos o precios y existencias fuera de rango.

El catálogo separa la habilitación del producto (`available`) de las existencias (`stock`). Un producto habilitado con cero unidades se muestra agotado. Un producto fuera de oferta permanece visible con su estado y no se puede agregar, aunque tenga unidades registradas. El carrito agrupa las unidades por identificador y aplica la regla de stock a cada actualización. Sus datos se reinician al recargar.

## Etapas siguientes

1. Completar F05 con la vista del carrito, edición de cantidades y eliminación de productos.
2. Incorporar el catálogo desde Excel y desarrollar, en etapas separadas, checkout, simulación de pagos y persistencia de pedidos ficticios.
3. Integrar los dos modelos de recomendación en Python y scikit-learn con datos de demostración.
