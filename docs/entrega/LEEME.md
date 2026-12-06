# Preparación de la entrega de La Previa

**Entrega y demostración: miércoles 9 de diciembre de 2026.** Esta carpeta prepara los archivos y el cierre de la Evaluación 3 de E-Commerce de INACAP. La [auditoría](../trazabilidad.md) indica qué está verificado y qué requiere trabajo del equipo.

## Equipo y nombres de entrega

- Juan José Bossa Canto.
- Ricardo Andrés Labra Parra.
- Giuliana Ayline Salazar Martínez.

La distribución de responsabilidades y exposición está pendiente. Los nombres finales son:

| Producto | Nombre |
| --- | --- |
| Proyecto comprimido | `PROYECTO_ECOMMERCE_BOSSA_LABRA_SALAZAR.ZIP` |
| Presentación | `PRESENTACION_ECOMMERCE_BOSSA_LABRA_SALAZAR.PPTX` |
| Carpeta de evidencias | `EVIDENCIAS_ECOMMERCE_BOSSA_LABRA_SALAZAR` |

## Ejecutar y demostrar

1. Desde la raíz de la fuente, con una versión compatible de Node.js y npm, ejecuta `npm ci` y `npm run dev`. Abre la URL anunciada por Vite. El [README](../../README.md) contiene el rango de versiones, las instrucciones de producción y las pruebas. En PowerShell puedes usar `npm.cmd`.
2. Añade dos unidades de Brava Lager. El subtotal de ejemplo es **$4.380**. Retiro agrega **$0** y despacho simulado agrega **$2.990** para un total de **$7.370**. Usa **Cliente Demo**, **cliente@example.com** y, para despacho, **Calle de prueba 123**. La confirmación indica que el pedido es ficticio.
3. Anota el número del pedido de prueba. Recarga y prueba también **Consultar pedido** dentro del mismo navegador, perfil y origen. El almacenamiento es local.
4. Ejecuta `npm test` con Google Chrome instalado. Python 3.13 es necesario para regenerar y probar los modelos. El sitio sirve la exportación JSON y funciona sin Python. Sigue la [guía de modelos](../../ml/README.md).
5. Para ver las variantes de contorno y relleno abre `/?evaluacion=ab`. El selector está al final de la portada. Los procedimientos para el equipo están en [preparar las sesiones](preparar-sesiones.md).

## Aplicar el complemento de la Etapa 12

La carpeta `LP-entrega-provisional` fue exportada desde el proyecto local en Windows sobre `c975fbb`. El responsable informó que después ejecutó el proyecto y verificó los modelos en esa carpeta. Se aprobaron diez comprobaciones manuales y tres pruebas de Python, aparte de las 83 pruebas web ejecutadas previamente desde el repositorio. [Verificación técnica](verificacion-tecnica.md#verificación-de-la-etapa-12-desde-la-carpeta-exportada)

1. Descomprime el ZIP complementario en una carpeta temporal. Copia su `LEEME.md`, su `README.md` y su directorio `docs/` a las mismas rutas de la carpeta de entrega existente.
2. Si la carpeta de evidencias todavía tiene el nombre provisional, renombra esa misma carpeta a `EVIDENCIAS_ECOMMERCE_BOSSA_LABRA_SALAZAR`. Copia los dos archivos `INDICE.md` del complemento en la raíz de esa carpeta y en `06-correcciones/`, respectivamente. Conserva los demás archivos de evidencias.
3. Incorpora los tres registros de la Etapa 12 que preparó el equipo en las rutas del [inventario](evidencias.md#registros-locales-de-la-etapa-12). Conserva los CSV, el Excel, las observaciones y los archivos históricos. Abre el índice general y el de correcciones desde sus destinos y comprueba los enlaces.

## Cierre

La validación completa final, el arranque desde la carpeta y la revisión de procedencia ya están documentados. Quedan el [PPTX y la distribución de la exposición](presentacion.md), el ZIP académico definitivo, el ensayo y la defensa individual. Confirma con la docente la ponderación de la pauta y consulta su criterio sobre ED1 y ED2. El [inventario](evidencias.md#pendientes-finales) reúne estos puntos.
