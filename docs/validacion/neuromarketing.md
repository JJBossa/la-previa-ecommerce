# Decisiones visuales de La Previa

La tienda se dirige a personas adultas que buscan bebidas para una junta, incluidas opciones sin alcohol. Las siguientes justificaciones describen el propósito del diseño en esa tarea. La [guía de sesión](guia-de-sesion.md) y la [prueba A/B](prueba-ab.md) indican cómo observar si les facilita el recorrido.

## 1. Paleta y legibilidad

El blanco `#F3F6F1` se usa en texto principal, navegación y enlaces sobre el fondo oscuro `#101713`. El blanco suave `#DCE4DC` se usa en categorías, subtítulos e información complementaria. El lima de marca `#D3FF61` destaca acciones principales, iconos, foco, elementos seleccionados y cifras como el total. El logotipo conserva su tratamiento original.

Los enlaces de texto están subrayados. Al pasar el puntero, el verde aparece en el subrayado y el texto sigue blanco. La navegación indica la página activa con subrayado reforzado e identificación accesible. Las acciones deshabilitadas mantienen el texto legible sobre una superficie verde grisácea `#344539`.

| Uso | Texto | Fondo | Contraste |
| --- | --- | --- | ---: |
| Texto principal | `#F3F6F1` | `#101713` | 16,69:1 |
| Navegación principal | `#F3F6F1` | `#121A15` | 16,27:1 |
| Acción principal A | `#17230E` | `#D3FF61` | 14,22:1 |
| Acción principal B | `#17230E` | `#FFDB8A` | 12,28:1 |
| Aviso de edad | `#1C2811` | `#D3FF61` | 13,41:1 |
| Texto secundario de producto | `#DCE4DC` | `#19231C` | 12,46:1 |
| Acción deshabilitada | `#DCE4DC` | `#344539` | 7,87:1 |

Relaciones calculadas con la luminancia relativa sRGB. La [suite de tienda](../../tests/storefront.spec.ts) mide el contraste de acciones, aviso, navegación, enlaces y texto secundario en Chrome a 390 y 1366 px.

El ajuste se aplica por igual al contexto visual de A y B. El botón «Ver catálogo» conserva el relleno, el texto, el hover y los contrastes originales en ambas variantes. Como cambia el contexto de la portada, para las sesiones se debe usar una única compilación y registrar su commit. Si ya existieran observaciones de la portada anterior, conviene mantenerlas identificadas por separado.

## 2. Jerarquía visual

La portada presenta primero «Toda junta parte en La Previa», el surtido y el acceso al catálogo. Tamaño, posición y espacio agrupan esos tres niveles. En pantallas angostas, el texto y el enlace preceden a la imagen. Se observará qué llama primero la atención y si el participante encuentra la bebida buscada sin retrocesos.

## 3. Acción principal de compra

«Ver catálogo», «Agregar al carrito» y «Confirmar compra simulada» informan el siguiente paso y su consecuencia. El relleno, el texto contrastado y un foco visible hacen reconocibles las acciones con puntero o teclado. Se observará si la persona anticipa lo que pasará y reconoce la confirmación después de actuar.

## 4. Confianza y carga de información

Las tarjetas muestran nombre, formato, precio y disponibilidad. La ficha amplía descripción y condiciones. Carrito y checkout presentan costo y plazo de entrega junto al total. El pie enlaza ayuda y políticas, mientras que la confirmación distingue el pedido de prueba de una venta real. Este orden facilita revisar solo la información pertinente a cada decisión. Se observará si la persona puede explicar el costo, encontrar las condiciones y ubicar el número de pedido.
