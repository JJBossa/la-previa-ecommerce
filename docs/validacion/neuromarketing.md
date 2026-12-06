# Decisiones visuales de La Previa

La tienda se dirige a personas adultas que buscan bebidas para una junta, incluidas opciones sin alcohol. Las siguientes justificaciones describen el propósito del diseño en esa tarea. La [guía de sesión](guia-de-sesion.md) y la [prueba A/B](prueba-ab.md) indican cómo observar si les facilita el recorrido.

## 1. Paleta y legibilidad

El blanco `#FFFFFF` destaca las acciones principales, los iconos de acción, el foco y los estados seleccionados. El blanco suave `#F3F6F1` se usa en texto principal, navegación y enlaces. Las categorías, subtítulos e información complementaria usan `#DCE4DC`. El fondo general se mantiene en `#101713` y la advertencia de edad usa verde oscuro `#17271C`. El logotipo se muestra con sus colores originales sobre un contenedor blanco.

Los enlaces tienen subrayado blanco al pasar el puntero. La navegación indica la página activa con subrayado reforzado e identificación accesible. Los botones principales habituales pasan a blanco suave al pasar el puntero. En la evaluación A/B, ambas variantes conservan sus colores y subrayan «Ver catálogo» al pasar el puntero. El foco por teclado se marca con un contorno blanco. Las acciones deshabilitadas mantienen el texto legible sobre verde grisáceo `#344539`.

| Uso | Texto | Fondo | Contraste |
| --- | --- | --- | ---: |
| Texto principal | `#F3F6F1` | `#101713` | 16,69:1 |
| Navegación principal | `#F3F6F1` | `#121A15` | 16,27:1 |
| Acción habitual y variante B | `#17230E` | `#FFFFFF` | 16,37:1 |
| Variante A sobre la portada | `#FFFFFF` | `#17271C` | 15,63:1 |
| Contorno y foco A/B sobre la portada | `#FFFFFF` | `#17271C` | 15,63:1 |
| Acción habitual al pasar el puntero | `#17230E` | `#F3F6F1` | 15,01:1 |
| Aviso de edad | `#FFFFFF` | `#17271C` | 15,63:1 |
| Texto secundario de producto | `#DCE4DC` | `#19231C` | 12,46:1 |
| Acción deshabilitada | `#DCE4DC` | `#344539` | 7,87:1 |

Relaciones calculadas con la luminancia relativa sRGB. La [suite de tienda](../../tests/storefront.spec.ts) mide el contraste de acciones, aviso, navegación, enlaces y texto secundario en Chrome a 390 y 1366 px.

En la [comparación de «Ver catálogo»](prueba-ab.md), B tuvo menor promedio (1,94 s frente a 3,10 s) y mediana (1,55 s frente a 2,37 s). El equipo eligió B, con relleno blanco sólido. Los datos describen seis intentos completados en `4572999`. Las tres personas fueron más rápidas en su segundo intento. La familiarización con la tarea puede explicar parte de la diferencia.

## 2. Jerarquía visual

La portada presenta primero «Toda junta parte en La Previa», el surtido y el acceso al catálogo. Tamaño, posición y espacio agrupan esos tres niveles. En pantallas angostas, el texto y el enlace preceden a la imagen. Se observará qué llama primero la atención y si el participante encuentra la bebida buscada sin retrocesos.

## 3. Acción principal de compra

«Ver catálogo», «Agregar al carrito» y «Confirmar compra simulada» informan el siguiente paso y su consecuencia. El relleno, el texto contrastado y un foco visible hacen reconocibles las acciones con puntero o teclado. En la sesión original, U03 tuvo dificultades para encontrar el carrito y entender el paso siguiente. La [corrección de orientación](correcciones.md) incorporó acceso visible al carrito y una confirmación con opciones para continuar. En la comprobación posterior U03 mostró una mejora parcial en orientación y ajuste de cantidades, sin ayuda. U01 comprendió las modalidades de entrega y U02 leyó los textos y botones sin dificultades ni ayuda.

## 4. Confianza y carga de información

Las tarjetas muestran nombre, formato, precio y disponibilidad. La ficha amplía descripción y condiciones. Carrito y checkout presentan costo y plazo de entrega junto al total. El pie enlaza ayuda y políticas, mientras que la confirmación distingue el pedido de prueba de una venta real. Este orden facilita revisar solo la información pertinente a cada decisión. Se observará si la persona puede explicar el costo, encontrar las condiciones y ubicar el número de pedido.
