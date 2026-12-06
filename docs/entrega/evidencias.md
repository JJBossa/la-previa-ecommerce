# Inventario y cierre de evidencias

La carpeta `LP-entrega-provisional` se preparó en Windows sobre [`c975fbb`](https://github.com/JJBossa/la-previa-ecommerce/commit/c975fbb8c9ffd99e09910751c970d86c25324a86), con el PR #10 fusionado. Las sesiones originales corresponden a `4572999`. La comparación técnica de las correcciones usa `4572999` y `d14b1f0`. [Registro técnico](verificacion-tecnica.md)

## Auditoría del comprimido y ajustes posteriores

La auditoría previa de ChatGPT fue una inspección de archivos del comprimido proporcionado por el equipo. Comprobó lo siguiente.

| Material | Resultado de la auditoría anterior |
| --- | --- |
| Fuente y configuración | Código y configuración presentes. Catálogo de 14 productos, 12 comprables y cuatro categorías. |
| Modelos | Archivos de Random Forest y K-Means, dataset sintético, métricas y exportación de recomendaciones presentes. |
| Correcciones | 18 capturas técnicas, dos JSON de mediciones y nueve capturas manuales anteriores y posteriores en JPG. |
| Cuestionario aplicado | PDF del formulario y CSV con respuestas codificadas. |
| Excel de validación | Cuatro hojas, incluidos los detalles de la compra en «Compra usuarios». Coinciden los 42 valores TAM/UTAUT y los siete promedios. |
| Registros de usuarios | Seis intentos A/B y registro de la comprobación posterior. |
| Pruebas locales | Registro de las 83 pruebas aprobadas sobre `c975fbb`. |

El equipo confirmó que después reorganizó las capturas según el problema, incorporó el registro independiente de compras y sustituyó el PDF original de La Previa por una copia revisada. Estos tres ajustes corresponden a la confirmación del equipo. La ejecución desde la carpeta exportada se registró después, en la Etapa 12, según informó el responsable del equipo.

## Rutas en la carpeta de evidencias

Las rutas son relativas a la carpeta de evidencias situada dentro de `LP-entrega-provisional`. El nombre final de esa carpeta es `EVIDENCIAS_ECOMMERCE_BOSSA_LABRA_SALAZAR`.

| Evidencia | Destino | Estado y alcance |
| --- | --- | --- |
| Capturas A con contorno y B con relleno, con registro de seis intentos | `02-prueba-ab/` | Sesiones completas y registro auditado. La selección de B está justificada en [Prueba A/B](../validacion/prueba-ab.md). |
| Registro independiente de compra | `03-validacion-funcional/` | Incorporación posterior confirmada por el equipo. La hoja «Compra usuarios» auditada contiene observaciones y asistencia adicionales del registro original. |
| `LP.csv` y cuestionario aplicado | `04-cuestionario-respuestas/` | CSV codificado y formulario auditados. La sustitución por la copia revisada del PDF de La Previa fue confirmada por el equipo. |
| `La_Previa_Resultados_Validacion.xlsx` | `05-promedios-tam-utaut/` | Cuatro hojas auditadas, 42 valores coincidentes y siete promedios exactos. La transcripción de Etapa 10 conserva su condición de copia de trabajo. |
| Capturas manuales de orientación | `06-correcciones/originales/correccion-1/` | JPG auditados. Nombres base `ficha_antes`, `ficha_despues`, `despuesdeagregar_antes` y `agregarcarrito_despues`. |
| Capturas manuales de legibilidad | `06-correcciones/originales/correccion-2/` | JPG auditados. Nombres base `catalogo_antes`, `catalogo_despues`, `carrito_antes`, `carrito_despues` y `carrito_dos_unidades`. |
| Capturas complementarias de Onda Tónica Original | `06-correcciones/originales/correccion-2/` | El equipo informó previamente capturas de dos unidades y de stock máximo. Se conservan separadas del recuento de nueve JPG de la comparación manual. |
| Paquete técnico de la Etapa 9 | `06-correcciones/tecnicas-etapa-9/` | 18 PNG a 390 y 1366 px, `mediciones-antes.json`, `mediciones-despues.json` e `indice.md`. Copia recuperable en `la-previa-etapa-9-evidencias.zip`. |
| Registro consolidado de comprobación posterior | `06-correcciones/comprobacion-posterior/` | Registro auditado. Contiene actividades parciales, con 3/3 sin ayuda, 2/3 sin dificultades y mejora parcial de U03. |
| Entrenamiento, dataset sintético, métricas, exportación | `07-modelos-ia/` y fuente editable | Archivos auditados. Los modelos se comprobaron con 3/3 pruebas en la Etapa 12 desde la carpeta exportada. Se conserva la ejecución histórica de la Etapa 9. |
| Registro de pruebas y capturas de Playwright | `08-pruebas-tecnicas/` y carpetas temáticas | 83 pruebas locales registradas en Windows sobre `c975fbb`. Se generaron 44 PNG durante esa ejecución. |
| PDF original de Librería Labraña, nueve páginas | Referencia metodológica de `10-fuentes/` | El equipo confirmó su revisión. Las preguntas 5 a 16 son doce afirmaciones TAM/UTAUT. Las preguntas 9 y 10 corresponden a esfuerzo por su contenido. El original no incluye dos ítems específicos de desempeño. ED1 y ED2 se incorporaron en la Evaluación 3 para cubrir esa dimensión. [Fuentes](fuentes.md#caso-trabajado-en-clase) |
| `U3_EV3_E-commerce.pdf` | `docs/referencias/`, copia de consulta fuera de Git | Referencia de la pauta. Sigue pendiente aclarar la discrepancia de ponderación. |

Los documentos anteriores mencionaban WebP. Las nueve capturas manuales auditadas estaban en JPG. Conserva los nombres y extensiones reales al actualizar los índices.

## Registros locales de la Etapa 12

El equipo preparó estos registros para incorporarlos al paquete local. Los archivos no están disponibles en Codex. La documentación incorpora los resultados informados por el responsable y conserva los CSV, el Excel, las capturas y los registros anteriores.

| Ruta en la carpeta de evidencias | Resultado documentado |
| --- | --- |
| `03-validacion-funcional/registro-compra-completa-final.md` | Tercera instancia. U01–U03 realizaron otra compra completa en la versión corregida. 3/3 completas y sin ayuda, con media de 37,44 s. [Validación final](../validacion/correcciones.md#compra-completa-final-en-la-versión-corregida) |
| `08-pruebas-tecnicas/verificacion-final-paquete.md` | Desde `LP-entrega-provisional`. `npm ci` instaló 87 paquetes, la auditoría informó cero vulnerabilidades y Vite 6.4.6 arrancó en 645 ms. Diez de diez comprobaciones manuales aprobadas. [Verificación técnica](verificacion-tecnica.md#verificación-de-la-etapa-12-desde-la-carpeta-exportada) |
| `08-pruebas-tecnicas/python-test-local.txt` | Desde la carpeta exportada. Se aprobaron las tres pruebas de modelos en 2,165 s. [Modelos](verificacion-tecnica.md#modelos-en-la-carpeta-exportada) |

El total automatizado local de 86 acumula las 83 pruebas web desde el repositorio sobre `c975fbb` y las 3 de Python desde la carpeta exportada. Las diez comprobaciones manuales se contabilizan aparte. Juan José Bossa Canto también confirmó la procedencia de las quince ilustraciones generadas mediante Codex y la autorización de uso del logotipo oficial. [Inventario visual](fuentes.md#inventario-de-recursos-visuales)

## Incorporación de la actualización documental

Aplica el ZIP complementario a la carpeta provisional existente siguiendo el [LEEME](LEEME.md). El complemento actualiza la documentación y los índices bajo `EVIDENCIAS_ECOMMERCE_BOSSA_LABRA_SALAZAR`. Conserva en la carpeta local las copias codificadas del CSV, el Excel, los registros y las capturas.

## Pendientes finales

| Pendiente | Qué falta |
| --- | --- |
| PPTX | Preparar `PRESENTACION_ECOMMERCE_BOSSA_LABRA_SALAZAR.PPTX` a partir del esquema de diez diapositivas. |
| Exposición | Distribuir las partes entre los tres integrantes. |
| ZIP académico | Preparar `PROYECTO_ECOMMERCE_BOSSA_LABRA_SALAZAR.ZIP` con la carpeta de evidencias y los registros locales del equipo. |
| Ensayo y defensa | Ensayar la demostración y preparar la defensa individual. |
| Ponderación | Confirmar con la docente la discrepancia registrada en la pauta. |
| ED1 y ED2 | La procedencia y la justificación de su incorporación están documentadas. Su aceptación académica queda sujeta al criterio de la docente. |
