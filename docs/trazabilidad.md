# Trazabilidad de la Evaluación 3

La asignación de F01 a F04 es provisional y se basa en el alcance de la etapa anterior. F05 y F06 siguen lo indicado en el encargo de esta etapa. La definición oficial y sus criterios de aceptación se completarán al contrastar esta matriz con el PDF del docente.

| ID | Alcance registrado en el proyecto | Archivo responsable | Prueba asociada | Estado |
| --- | --- | --- | --- | --- |
| F01 | Catálogo de 12 productos ficticios en cuatro categorías | [products.json](../src/data/products.json), [demoCatalog.ts](../src/data/demoCatalog.ts), [Catalog.tsx](../src/features/catalog/Catalog.tsx) | Catálogo adaptable y contraste | Implementado en el alcance descrito |
| F02 | Búsqueda por nombre, recuento y estado sin coincidencias | [products.ts](../src/features/catalog/products.ts), [Catalog.tsx](../src/features/catalog/Catalog.tsx) | Búsqueda insensible a tildes, filtro combinado, recuento y restablecimiento | Implementado en el alcance descrito |
| F03 | Filtros por categoría, combinación con búsqueda y restablecimiento | [Catalog.tsx](../src/features/catalog/Catalog.tsx) | Búsqueda insensible a tildes, filtro combinado, recuento y restablecimiento | Implementado en el alcance descrito |
| F04 | Fichas enlazables con atributos, precio, imagen, stock y condiciones | [ProductDetail.tsx](../src/features/catalog/ProductDetail.tsx), [main.tsx](../src/main.tsx) | Las doce fichas muestran datos completos e imágenes propias. Ficha inexistente y regreso al catálogo | Implementado en el alcance descrito |
| F05 | Altas desde catálogo y ficha, agrupación, cantidades validadas, eliminación, vaciado y estado vacío | [cart.ts](../src/features/cart/cart.ts), [CartProvider.tsx](../src/features/cart/CartProvider.tsx), [AddProduct.tsx](../src/features/cart/AddProduct.tsx), [CartView.tsx](../src/features/cart/CartView.tsx) | Casos de altas, edición inválida, eliminación, vaciado y teclado | Implementado en el alcance descrito |
| F06 | Precio unitario, subtotales, entrega y total en CLP con retiro o despacho simulado | [totals.ts](../src/features/cart/totals.ts), [demoDelivery.ts](../src/data/demoDelivery.ts), [CartView.tsx](../src/features/cart/CartView.tsx) | Cálculos en ambos modos y actualización al editar cantidades | Implementado en el alcance descrito |
| F07 | Definición pendiente del PDF oficial | — | — | Pendiente |
| F08 | Definición pendiente del PDF oficial | — | — | Pendiente |

## Decisiones técnicas

- El reducer aplica las reglas sobre el estado confirmado y comprueba el stock en cada operación. La interfaz anuncia los cambios y mantiene el foco en un destino estable al quitar una línea o vaciar el carrito.
- El subtotal de cada línea es el precio unitario por la cantidad confirmada. El resumen suma las líneas y añade el costo de entrega una vez por carrito. Los valores se expresan en pesos chilenos enteros.
- El retiro cuesta $0 y muestra 30–60 minutos. El despacho local cuesta $2.990 y muestra 60–120 minutos. Los valores son ficticios y están centralizados en el adaptador de datos de demostración.
- La selección de entrega y el carrito viven en memoria. El catálogo de demostración aporta las existencias de referencia.

## Evidencias

Las suites [storefront.spec.ts](../tests/storefront.spec.ts) y [cart.spec.ts](../tests/cart.spec.ts) se ejecutan sobre la compilación de producción con `npm test`. Playwright verifica ambos recorridos en 390 y 1366 px y guarda las capturas en `test-results/`.

La ejecución de cierre completó la comprobación de tipos y la compilación de Vite. Aprobaron **20 de 20 pruebas en Chrome**, 10 por resolución. En cada tamaño aprobaron los seis casos previos de catálogo y fichas y los cuatro casos nuevos de carrito. La revisión de las capturas confirmó una columna en móvil y un resumen lateral en escritorio, sin desbordamiento horizontal.

Como evidencia del cálculo, tres unidades de Brava Lager a $2.190 sumaron $6.570. Con despacho local de $2.990 el total fue $9.560. Los intentos de editar con cero, cantidades negativas, fracciones o cantidades superiores al stock conservaron los montos confirmados.
