# Preparación de la entrega de La Previa

**Entrega y demostración: miércoles 9 de diciembre de 2026.** Esta carpeta prepara los archivos y el cierre de la Evaluación 3 de E-Commerce de INACAP. La [auditoría](../trazabilidad.md) indica qué está verificado y qué requiere trabajo del equipo.

## Ejecutar y demostrar

1. Desde la raíz de la fuente, con una versión compatible de Node.js y npm, ejecuta `npm ci` y `npm run dev`. Abre la URL anunciada por Vite. El [README](../../README.md) contiene el rango de versiones, las instrucciones de producción y las pruebas. En PowerShell puedes usar `npm.cmd`.
2. Añade dos unidades de Brava Lager. El subtotal de ejemplo es **$4.380**. Retiro agrega **$0** y despacho simulado agrega **$2.990** para un total de **$7.370**. Usa **Cliente Demo**, **cliente@example.com** y, para despacho, **Calle de prueba 123**. La confirmación indica que el pedido es ficticio.
3. Anota el número del pedido de prueba. Recarga y prueba también **Consultar pedido** dentro del mismo navegador, perfil y origen. El almacenamiento es local.
4. Ejecuta `npm test` con Google Chrome instalado. Python 3.13 es necesario para regenerar y probar los modelos. El sitio sirve la exportación JSON y funciona sin Python. Sigue la [guía de modelos](../../ml/README.md).
5. Para ver las variantes de contorno y relleno abre `/?evaluacion=ab`. El selector está al final de la portada. Los procedimientos para el equipo están en [preparar las sesiones](preparar-sesiones.md).

## Estructura provisional

Conserva la fuente versionada con `src/`, `public/`, `tests/`, `ml/`, `docs/`, los archivos de configuración, `package.json` y `package-lock.json`. Desde la raíz, usa un checkout limpio del commit documental y una carpeta de destino nueva. El ejemplo toma el juego histórico de capturas de Etapa 9 asociado al commit de aplicación `d14b1f0`.

```powershell
& docs/entrega/preparar-carpeta.ps1 -Destino .entrega-etapa10.local -Resultados test-results -CommitAplicacion d14b1f0
```

`-Resultados` debe apuntar a una sola colección de Playwright con los PNG requeridos de `movil-390` y `escritorio-1366`. El script exige exactamente una captura de cada nombre y ancho. Si se usa otra ejecución, indica el commit real de sus capturas. `-Registros` es opcional y copia únicamente los logs técnicos reconocidos. Usa el directorio de captura histórico o una ejecución identificada por separado. `-BorradorLocal` tiene un conjunto fijo de archivos y no sustituye un checkout limpio con toda la documentación de cierre.

### Incorporar las evidencias locales

El script exporta los archivos de Git y copia PNG reconocidos de Playwright. Las evidencias que están fuera de Git, los WebP del equipo y las capturas técnicas de correcciones requieren un paso de copia manual.

1. Prepara las copias codificadas de los originales bajo `docs/validacion/resultados-locales/etapa-10/ingreso/`, usando las subcarpetas de destino del inventario en `docs/entrega/evidencias.md`.
2. Desde ese ingreso, copia solo los archivos revisados a sus destinos en `.entrega-etapa10.local/EVIDENCIAS_ECOMMERCE_APELLIDOS/`. Añade también el árbol `docs/validacion/resultados-locales/etapa-9/` completo bajo `06-correcciones/tecnicas-etapa-9/`. Si usas el ZIP de evidencias técnicas, extrae la carpeta `etapa-9` allí en lugar de copiarla dos veces.
3. En la carpeta preparada, actualiza `EVIDENCIAS_ECOMMERCE_APELLIDOS/INDICE.md` con el estado real y las rutas incorporadas. El índice automático conserva texto de la auditoría anterior. Usa `docs/entrega/LEEME.md` como la guía completa. Haz que el `LEEME.md` de la raíz del paquete enlace a esa guía, al inventario y al índice de evidencias. El exportador solo ajusta algunos enlaces al trasladar la guía a la raíz.
4. Comprueba que las copias se abran desde su destino y que cada anexo necesario esté presente. Conserva los archivos privados en el espacio local del equipo y los datos codificados en la entrega.

| Carpeta dentro de `EVIDENCIAS_ECOMMERCE_APELLIDOS` | Material preparado | Completar antes de entregar |
| --- | --- | --- |
| `01-paleta-contrastes` | Paleta, contraste y capturas técnicas en ambos anchos. | Asociar las capturas al commit que corresponda. |
| `02-prueba-ab` | Protocolo, seis intentos, selección de B y capturas técnicas. | Incorporar registros y capturas originales. |
| `03-validacion-funcional` | Guion, tres recorridos registrados, compra normal, errores y pedido recuperado. | Incorporar los registros de compra codificados. |
| `04-cuestionario-respuestas` | Catorce afirmaciones, escala y redacción aplicada de ED1 y ED2. | Incorporar copias revisadas del PDF y las respuestas. |
| `05-promedios-tam-utaut` | Plantilla, transcripción local y siete promedios cotejados. | Incorporar el Excel original en una copia codificada. |
| `06-correcciones` | Dos correcciones, 18 capturas técnicas y resumen de comprobación posterior. | Copiar el árbol técnico, las capturas originales y el registro posterior. |
| `07-modelos-ia` | Modelos reproducibles, perfiles, vecinos y capturas. | Confirmar que se exporten código de entrenamiento, CSV sintético y resultados. |
| `08-pruebas-tecnicas` | Resultados históricos, capturas de campañas, ayuda y postventa. | Verificar el acceso desde el equipo de demostración e identificar los logs incluidos. |
| `09-bitacora-ia` | Intervenciones, commits y pruebas. | Confirmar responsables de revisión. |
| `10-fuentes` | Inventario, arquitectura, seguridad, fuentes comerciales y marketing. | Confirmar caso de clase, procedencia de imágenes y fuentes pendientes. |

## Cierre

- Cierra las confirmaciones del inventario, coteja con la pauta original y completa la comparación con el caso de clase que confirme el equipo.
- Excluye del paquete `node_modules/`, `dist/`, entornos Python, cachés, credenciales, datos personales y archivos de trabajo temporales. Conserva las capturas seleccionadas, el CSV sintético y las exportaciones de los modelos. La copia de consulta de la pauta se mantiene local y fuera de Git.
- Verifica de nuevo el LEEME y la lista técnica sobre la misma versión que se demostrará. Reúne el código y `EVIDENCIAS_ECOMMERCE_APELLIDOS/` dentro de `PROYECTO_ECOMMERCE_APELLIDOS.ZIP` cuando las evidencias estén completas.
- Sube además `PRESENTACION_ECOMMERCE_APELLIDOS.PPTX`, con hasta diez diapositivas. Ensaya los recorridos dentro de los 15 minutos grupales. La presentación y el ZIP definitivos siguen pendientes.
