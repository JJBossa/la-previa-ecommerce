# Decisiones visuales de La Previa

La tienda se dirige a personas adultas que buscan bebidas para una junta, incluidas opciones sin alcohol. Las siguientes justificaciones describen el propósito del diseño en esa tarea. La [guía de sesión](guia-de-sesion.md) y la [prueba A/B](prueba-ab.md) indican cómo observar si les facilita el recorrido.

## 1. Paleta y legibilidad

El blanco `#FFFFFF` destaca las acciones principales, los iconos de acción, el foco y los estados seleccionados. El blanco suave `#F3F6F1` se usa en texto principal, navegación y enlaces. Las categorías, subtítulos e información complementaria usan `#DCE4DC`. El fondo general se mantiene en `#101713` y la advertencia de edad usa verde oscuro `#17271C`. El logotipo se muestra con sus colores originales sobre un contenedor blanco.

Los enlaces tienen subrayado blanco al pasar el puntero. La navegación indica la página activa con subrayado reforzado e identificación accesible. Los botones principales pasan a blanco suave al pasar el puntero y el foco por teclado se marca con un contorno blanco. Las acciones deshabilitadas mantienen el texto legible sobre verde grisáceo `#344539`.

| Uso | Texto | Fondo | Contraste |
| --- | --- | --- | ---: |
| Texto principal | `#F3F6F1` | `#101713` | 16,69:1 |
| Navegación principal | `#F3F6F1` | `#121A15` | 16,27:1 |
| Acción principal A y B | `#17230E` | `#FFFFFF` | 16,37:1 |
| Acción principal en hover | `#17230E` | `#F3F6F1` | 15,01:1 |
| Aviso de edad | `#FFFFFF` | `#17271C` | 15,63:1 |
| Texto secundario de producto | `#DCE4DC` | `#19231C` | 12,46:1 |
| Acción deshabilitada | `#DCE4DC` | `#344539` | 7,87:1 |

Relaciones calculadas con la luminancia relativa sRGB. La [suite de tienda](../../tests/storefront.spec.ts) mide el contraste de acciones, aviso, navegación, enlaces y texto secundario en Chrome a 390 y 1366 px.

La comparación actual de «Ver catálogo» aísla el grosor del borde interior. A usa 1 px y B usa 4 px sobre el mismo relleno blanco. Las sesiones siguen pendientes.

## 2. Jerarquía visual

La portada presenta primero «Toda junta parte en La Previa», el surtido y el acceso al catálogo. Tamaño, posición y espacio agrupan esos tres niveles. En pantallas angostas, el texto y el enlace preceden a la imagen. Se observará qué llama primero la atención y si el participante encuentra la bebida buscada sin retrocesos.

## 3. Acción principal de compra

«Ver catálogo», «Agregar al carrito» y «Confirmar compra simulada» informan el siguiente paso y su consecuencia. El relleno, el texto contrastado y un foco visible hacen reconocibles las acciones con puntero o teclado. Se observará si la persona anticipa lo que pasará y reconoce la confirmación después de actuar.

## 4. Confianza y carga de información

Las tarjetas muestran nombre, formato, precio y disponibilidad. La ficha amplía descripción y condiciones. Carrito y checkout presentan costo y plazo de entrega junto al total. El pie enlaza ayuda y políticas, mientras que la confirmación distingue el pedido de prueba de una venta real. Este orden facilita revisar solo la información pertinente a cada decisión. Se observará si la persona puede explicar el costo, encontrar las condiciones y ubicar el número de pedido.
