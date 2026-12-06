# Inventario y pendientes de la entrega académica

**Base revisada:** `3368fc35a0ba1cdd597ee186f61d47f00a3e8f41` de `main`, con el PR #9 fusionado. Las sesiones originales corresponden a `4572999`. La evidencia técnica de las correcciones corresponde a la implementación `d14b1f0`, incluida en el PR #9.

Las carpetas de destino se indican dentro de `EVIDENCIAS_ECOMMERCE_APELLIDOS/`. «Con el equipo» indica que su existencia fue informada y que el archivo no está disponible en el entorno de la Etapa 10. Los relatos y métricas consolidados se encuentran en [Prueba A/B](../validacion/prueba-ab.md) y [Correcciones](../validacion/correcciones.md).

| Archivo o evidencia esperada | Requisito que respalda | Destino | Disponibilidad | Acción |
| --- | --- | --- | --- | --- |
| Capturas originales A con contorno y B con relleno | Comparación de una variable visual | `02-prueba-ab/` | Con el equipo, nombres por confirmar | Copiar ambas con su variante y versión. Identificar las capturas automatizadas por separado. |
| Registro original de seis intentos y justificación | Tres personas, orden, tiempos, cumplimiento y elección | `02-prueba-ab/` | Original con el equipo. Tabla y decisión documentadas | Añadir copia codificada del registro. |
| Registros originales de compra | Tres recorridos, tiempos, dispositivo, resolución y ayuda | `03-validacion-funcional/` | Con el equipo. Resumen documentado | Añadir copia codificada. Mantener sin completar los campos sin respaldo. |
| `LP.csv` | Respuestas del formulario y cotejo de la redacción aplicada | `04-cuestionario-respuestas/` | Con el equipo | Cotejar y exportar una copia con U01–U03 y los ítems necesarios. Omitir metadatos innecesarios. |
| `LP - Formularios de Google.pdf` | Instrumento aplicado y escala | `04-cuestionario-respuestas/` | Con el equipo | Incorporar la versión apta para entrega, con datos identificables ocultos si aparecen. |
| `La_Previa_Resultados_Validacion.xlsx` | Promedios por persona y por dimensión | `05-promedios-tam-utaut/` | Original con el equipo. Transcripción de trabajo local disponible | Revisar el original con el equipo e incorporar una copia codificada. Mantener la transcripción identificada como derivada. |
| `ficha_antes.webp` y `ficha_despues.webp` | Orientación y condiciones de Onda Limón | `06-correcciones/originales/correccion-1/` | Con el equipo | Incorporar los dos estados con sus nombres y versión si consta. |
| `despuesdeagregar_antes.webp` y `agregarcarrito_despues.webp` | Confirmación y continuidad después de agregar | `06-correcciones/originales/correccion-1/` | Con el equipo | Incorporar los dos estados. |
| `catalogo_antes.webp` y `catalogo_despues.webp` | Legibilidad y tamaño de los controles del catálogo | `06-correcciones/originales/correccion-2/` | Con el equipo | Incorporar los dos estados. |
| `carrito_antes.webp`, `carrito_despues.webp` y `carrito_dos_unidades.webp` | Cantidades, subtotal y total de Onda Limón | `06-correcciones/originales/correccion-2/` | Con el equipo | Incorporar estados de una y dos unidades. |
| Capturas complementarias de Onda Tónica Original | Dos unidades y límite de stock alcanzado | `06-correcciones/originales/correccion-2/` | Con el equipo, nombres por confirmar | Añadir como comprobación complementaria de stock. |
| Registro original de la comprobación posterior | Resultado por actividad y ayuda en U01–U03 | `06-correcciones/comprobacion-posterior/` | Con el equipo. Resumen documentado | Añadir copia codificada y conservar la observación aproximada de U03. |
| 18 PNG, índice y dos JSON de mediciones de Etapa 9 | Comparación técnica antes/después, geometría y totales | `06-correcciones/tecnicas-etapa-9/` | Disponibles en `docs/validacion/resultados-locales/etapa-9/` y en `la-previa-etapa-9-evidencias.zip` | Copiar el árbol completo, con `390px/` y `1366px/`, desde una sola de las dos copias. |
| Capturas de Playwright y registros técnicos | Recorridos automatizados, contraste, operación y recomendaciones | `01-paleta-contrastes/`, `02-prueba-ab/`, `03-validacion-funcional/`, `07-modelos-ia/`, `08-pruebas-tecnicas/` | Capturas históricas de Etapa 9 en `test-results/`. Resumen versionado | Identificar el commit y la fecha de la ejecución que se adjunte. |
| `U3_EV3_E-commerce.pdf` | Cotejo de requisitos y referencias de página | `docs/referencias/` fuera de Git, como material de consulta | Con el equipo. Ausente en el entorno | Contrastar con la pauta y confirmar con el docente la discrepancia de ponderación registrada. |

## Incorporación local

1. Organiza copias aptas para entrega en `docs/validacion/resultados-locales/etapa-10/ingreso/`, por carpeta de destino. Conserva los originales en su ubicación controlada. Deja únicamente los códigos U01, U02 y U03 en las copias del paquete y revisa nombres, correos, formularios y metadatos antes de copiarlas.
2. Usa `docs/validacion/resultados-locales/etapa-10/TAM-UTAUT-transcripcion-etapa-10.xlsx` para el cotejo local. Es una transcripción de los 42 valores codificados facilitados para esta etapa. El original del equipo es `La_Previa_Resultados_Validacion.xlsx`.
3. Prepara la carpeta de trabajo siguiendo el [LEEME](LEEME.md). El exportador toma la fuente versionada y los PNG de Playwright que reconoce. Incorpora manualmente las copias revisadas del paso 1 y el árbol técnico de la Etapa 9 en los destinos de la tabla. Actualiza el índice de la carpeta preparada con nombre, versión y origen de cada evidencia incluida.
4. Revisa el contenido de cada carpeta y abre una muestra de los archivos desde el paquete de trabajo. Conserva la relación con los commits y registra los faltantes en el índice. Los resultados locales y las respuestas permanecen fuera de Git.

## Confirmaciones del equipo

| Pendiente | Qué confirmar o aportar |
| --- | --- |
| Integrantes y presentación | Nombres, apellidos, responsabilidades, reparto del tiempo y responsable de cada parte de la defensa. |
| Revisión de IA | Identificar quién revisó cada intervención en la bitácora y cerrar la revisión colectiva. |
| Caso de clase | Confirmar la plataforma o caso estudiado, su fuente y la comparación que se presentará. |
| Recursos visuales | Acreditar autoría, licencia y procedencia de portada e ilustraciones y documentar el permiso del logotipo cuando corresponda. |
| Evaluación 2 | Recuperar los originales de ED1 y ED2 o dejar constancia de la limitación y documentar la aprobación de las adaptaciones aplicadas. |
| Operación comercial | Confirmar con el propietario las condiciones comerciales y de postventa pendientes. |
| GitHub Actions | Aportar el enlace y el resultado del run alojado pertinente o confirmar su estado. El fallo histórico de arranque permanece documentado. |
| Evidencias originales | Incorporar copias codificadas y cotejar formulario, hoja de resultados, registros originales y comprobación posterior. Añadir fecha, versión o dispositivo de la comprobación solo si constan. |
| Pauta y evaluación | Revisar la pauta original y consultar la discrepancia de ponderación al docente. |
| Entrega | Validar el contenido y el acceso desde el equipo de demostración, cerrar el ZIP académico, preparar el PPTX y ensayar la defensa. |

El repositorio queda preparado para la auditoría preliminar. El ZIP académico y el PPTX quedan pendientes hasta reunir y cotejar el material del equipo.
