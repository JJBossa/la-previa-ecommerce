# Preparación de la entrega de La Previa

**Entrega y demostración: miércoles 9 de diciembre de 2026.** Esta carpeta prepara los archivos y el cierre de la Evaluación 3 de E-Commerce de INACAP. La [auditoría](../trazabilidad.md) indica qué está verificado y qué requiere trabajo del equipo.

## Ejecutar y demostrar

1. Desde la raíz de la fuente, con una versión compatible de Node.js y npm, ejecuta `npm ci` y `npm run dev`. Abre la URL anunciada por Vite. El [README](../../README.md) contiene el rango de versiones, las instrucciones de producción y las pruebas. En PowerShell puedes usar `npm.cmd`.
2. Añade dos unidades de Brava Lager. El subtotal de ejemplo es **$4.380**. Retiro agrega **$0** y despacho simulado agrega **$2.990** para un total de **$7.370**. Usa **Cliente Demo**, **cliente@example.com** y, para despacho, **Calle de prueba 123**. La confirmación indica que el pedido es ficticio.
3. Anota el número del pedido de prueba. Recarga y prueba también **Consultar pedido** dentro del mismo navegador, perfil y origen. El almacenamiento es local.
4. Ejecuta `npm test` con Google Chrome instalado. Python 3.13 es necesario para regenerar y probar los modelos. El sitio sirve la exportación JSON y funciona sin Python. Sigue la [guía de modelos](../../ml/README.md).
5. Para ver las variantes de contorno y relleno abre `/?evaluacion=ab`. El selector está al final de la portada. Los procedimientos para el equipo están en [preparar las sesiones](preparar-sesiones.md).

## Estructura provisional

Al preparar la entrega conserva la fuente versionada con `src/`, `public/`, `tests/`, `ml/`, `docs/`, los archivos de configuración, `package.json` y `package-lock.json`. En un checkout de Git, tras ejecutar `npm test` en el commit que se demostrará, crea una carpeta provisional nueva en PowerShell.

```powershell
& docs/entrega/preparar-carpeta.ps1 -Destino .auditoria-etapa8.local/entrega -Resultados test-results
```

El script genera el LEEME en la raíz, ordena las capturas y registra el commit. Acepta `-Registros` cuando tienes una carpeta con los logs técnicos de la misma ejecución y `-CommitAplicacion` para indicar el commit de las capturas si los cambios posteriores solo fueron de documentación o pruebas. `-BorradorLocal` se reserva para preparar una revisión sin publicar y se indica en el índice resultante.

| Carpeta dentro de `EVIDENCIAS_ECOMMERCE_APELLIDOS` | Material disponible | Completar antes de entregar |
| --- | --- | --- |
| `01-paleta-contrastes` | Justificación de paleta, contraste medido y capturas de portada a ambos anchos. | Actualizar capturas si las correcciones cambian la versión mostrada. |
| `02-prueba-ab` | Protocolo, seis intentos, selección de B y capturas técnicas de ambas variantes. | Incorporar los registros originales codificados. |
| `03-validacion-funcional` | Guion, tres recorridos registrados, compra normal, errores y pedido recuperado. | Incorporar las notas originales codificadas. |
| `04-cuestionario-respuestas` | Doce afirmaciones recuperadas de Evaluación 2, dos propuestas identificadas como pendientes y anclajes de 1 a 5. | Cotejar ED1 y ED2 con la versión aplicada y adjuntar las respuestas anónimas. |
| `05-promedios-tam-utaut` | Plantilla Excel y siete promedios informados en [Correcciones](../validacion/correcciones.md). | Cotejar los promedios con las respuestas originales. |
| `06-correcciones` | Dos cambios, hallazgos y capturas técnicas de antes y después. | Incorporar las capturas originales y comprobar ambas correcciones con el equipo. |
| `07-modelos-ia` | Evaluación reproducible, perfiles, vecinos y capturas de ambos modelos. | Ensayar la explicación de entradas, salidas y límites. |
| `08-pruebas-tecnicas` | Registro de casos, resultados, capturas técnicas, campañas, ayuda y postventa. | Repetir la lista de verificación sobre la versión que se entregará. |
| `09-bitacora-ia` | Intervenciones, commits y pruebas. | Confirmar responsables de revisión y completar la comprobación colectiva. |
| `10-fuentes` | Inventario, referencia del formulario de Evaluación 2, arquitectura, seguridad, contexto comercial y marketing. | Añadir el caso de clase y la procedencia de recursos sin confirmar. |

## Cierre

- Confirma los apellidos y la distribución de funciones de los tres integrantes. Completa todas las evidencias pendientes, incluida la comparación con un caso trabajado en clase.
- Excluye del paquete `node_modules/`, `dist/`, entornos Python, cachés, credenciales, datos personales y archivos de trabajo temporales. Conserva las capturas seleccionadas, el CSV sintético y las exportaciones de los modelos. La copia de consulta de la pauta se mantiene local y fuera de Git.
- Verifica de nuevo el LEEME y la lista técnica sobre la misma versión que se demostrará. Reúne el código y `EVIDENCIAS_ECOMMERCE_APELLIDOS/` dentro de `PROYECTO_ECOMMERCE_APELLIDOS.ZIP` cuando las evidencias estén completas.
- Sube además `PRESENTACION_ECOMMERCE_APELLIDOS.PPTX`, con hasta diez diapositivas. Ensaya los recorridos dentro de los 15 minutos grupales. La presentación y el ZIP definitivos siguen pendientes.
