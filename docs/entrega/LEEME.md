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

## Actualizar LP-entrega-provisional

La carpeta provisional ya fue creada desde el proyecto local en Windows sobre `c975fbb`. El equipo incorporó manualmente las evidencias y confirmó los ajustes tras la auditoría. Para aplicar la Etapa 11B, usa la carpeta existente. [Registro técnico](verificacion-tecnica.md#preparación-y-auditoría-de-la-entrega-provisional)

1. Descomprime el ZIP complementario de la Etapa 11B en una carpeta temporal. Copia `README.md` y `docs/` a las mismas rutas dentro de `LP-entrega-provisional`.
2. En la carpeta de evidencias existente, reemplaza el `INDICE.md` general y el `06-correcciones/INDICE.md` con las copias del ZIP. El ZIP usa el nombre provisional `EVIDENCIAS_ECOMMERCE_APELLIDOS` que generó el script. Si la carpeta local ya tiene el nombre final, copia los índices en ella. Para aplicar los Markdown descargados por separado, usa el índice general en la raíz de evidencias y el índice de correcciones en `06-correcciones/`, ambos con el nombre `INDICE.md`.
3. Conserva las capturas, los registros, el CSV y el Excel en sus carpetas actuales. Abre ambos índices desde su destino. El documento de referencia de la entrega es `docs/entrega/LEEME.md`. Si el `LEEME.md` de la raíz exportada sigue mostrando instrucciones antiguas, actualiza su enlace a esta guía.
4. Prueba la ejecución desde la carpeta de entrega y registra el resultado aparte de las 83 pruebas realizadas en el proyecto local. Realiza también la nueva comprobación de los modelos.

## Cierre

Revisa los [pendientes del inventario](evidencias.md#pendientes-reales). Comprueba la compra completa posterior con los tres participantes, coteja «Compra usuarios», completa la procedencia visual y confirma con el docente la ponderación de la pauta. Mantén las copias de evaluación codificadas y los datos identificables en la ubicación controlada del equipo.

Usa el [esquema de presentación](presentacion.md) de diez diapositivas y 14 minutos para distribuir la exposición y ensayar la defensa individual. El ZIP académico definitivo y el PPTX se prepararán después de cerrar las comprobaciones.
