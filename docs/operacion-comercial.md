# Operación comercial y marco de referencia

## Recorridos de la demostración

| Pantalla | Qué puede comprobar el evaluador |
| --- | --- |
| `/#entrega` | Costos y plazos simulados consistentes con carrito, checkout y confirmación. Dirección y horario del negocio, cobertura comercial y propuesta de postventa. |
| `/#ayuda` | Contacto comercial, preguntas frecuentes y registro local de una consulta ficticia. Muestra los errores por campo y conserva el formulario ante un fallo de almacenamiento. |
| `/#politicas` | Responsable académico, identificación del negocio, condiciones, finalidad y límites de los datos locales, mayoría de edad y enlaces oficiales. |

Después de confirmar, el número permite recuperar el resumen del pedido simulado. En la postventa, una solicitud de ejemplo queda como registro en el navegador y el pedido conserva su estado. El formulario confirma el guardado solo si su adaptador termina correctamente y explica que la consulta no se envió. Borrar los datos del sitio elimina los registros de ese origen. El navegador puede impedir el guardado por ajustes, modo privado o cuota. El formulario no pide nombre ni contacto e indica que se debe usar texto ficticio sin datos personales reales.

## Alcance académico de las condiciones

El equipo confirmó que las condiciones comerciales propuestas sirven para la simulación académica. Los datos reales del establecimiento se detallan en la sección siguiente.

| Componente | Alcance |
| --- | --- |
| Catálogo, precios y stock | Datos de demostración para recorrer el catálogo y validar las cantidades. |
| Costos y plazos | Valores simulados para calcular el total y mostrar la entrega. |
| Modalidades de entrega | Retiro en tienda y despacho local como alternativas del prototipo. La cobertura confirmada del establecimiento se documenta por separado. |
| Postventa | Procedimientos propuestos y registro local de consultas ficticias para la demostración. |
| Pedidos y pagos | Checkout y confirmaciones ficticias. El flujo académico carece de cobros, reservas y solicitudes de despacho reales. |

## Datos comerciales confirmados por el propietario

La [configuración del negocio](../src/data/business.ts) alimenta el pie de página, Ayuda y contacto, Entrega y postventa y Condiciones y privacidad.

| Dato | Información confirmada |
| --- | --- |
| Nombre comercial | La Previa — Botillería |
| Dirección y referencia para retiro | Lautaro 982, Santa Juana, Región del Biobío, Chile |
| Horario | Domingo a jueves de 10:00 a 01:00 del día siguiente. Viernes y sábado de 10:00 a 02:00 del día siguiente. |
| Teléfono y WhatsApp | +56 9 7755 7599 |
| Correo | bossajuanjose@gmail.com |
| Canales de atención | WhatsApp y correo electrónico |
| Cobertura de despacho | Exclusivamente dentro de Santa Juana, Chile |

El horario se lee según el día de apertura y el cierre corresponde al día calendario siguiente. El sitio muestra el horario informado. Los enlaces de llamada, WhatsApp, correo y Google Maps abren servicios externos. El formulario ficticio funciona por separado y registra solo en el navegador.

Los costos y plazos de la [configuración de demostración](../src/data/demoDelivery.ts) siguen siendo ficticios. El retiro usa $0 y 30–60 minutos. El despacho simulado dentro de Santa Juana usa $2.990 y 60–120 minutos. El checkout acepta una dirección de ejemplo y carece de verificación geográfica. Un pedido de prueba no genera una reserva, un pago ni una solicitud al negocio.

## Propuesta de cambios, devoluciones y cancelaciones

**Propuesta para la simulación académica.** Cualquier uso comercial futuro requiere condiciones efectivas y, cuando corresponda, aprobación del propietario.

1. Recibir solicitudes de cancelación voluntaria antes de comenzar la preparación y evaluar qué gestiones siguen siendo posibles si el pedido ya está en preparación y aún no fue entregado. Informar la respuesta y las acciones acordadas al cliente. Mantener este trámite independiente de la garantía legal y del retracto cuando correspondan.
2. Si el producto recibido es incorrecto, revisar el pedido y lo entregado para corregir el error. Si está dañado o presenta defectos, atender la solicitud y ofrecer las soluciones que correspondan según el caso y los derechos del consumidor.
3. Para solicitar asistencia comercial, usar WhatsApp o correo desde la página de ayuda. Indicar el número de pedido real si lo hubiera y explicar brevemente lo ocurrido. Para ensayar el flujo académico, registrar una consulta ficticia en el formulario local.
4. Antes de publicar una política comercial, revisar el procedimiento y las condiciones con la Ley 19.496 y el Reglamento de Comercio Electrónico. Confirmar cómo informar y atender el retracto cuando proceda, la garantía legal, las devoluciones, los reembolsos y el seguimiento. [BCN · Ley del Consumidor](https://www.bcn.cl/leychile/navegar?idNorma=1160403) · [SERNAC · Derechos en comercio electrónico](https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html)

## Marco chileno para el 9 de diciembre de 2026

Fuentes revisadas el 24 de noviembre de 2026. El corte indicado corresponde a la evaluación académica. El prototipo demuestra recorridos y validaciones. La operación comercial requiere revisar la normativa vigente, identificar al proveedor y definir procesos reales.

| Materia | Marco de referencia | Alcance implementado y trabajo pendiente |
| --- | --- | --- |
| Derechos del consumidor y comercio electrónico | La Ley 19.496, en su texto refundido, y el Decreto Supremo 6 de 2021 exigen informar al consumidor antes de contratar. Entre los puntos relevantes están identidad y contacto, características, costo total desglosado, disponibilidad, entrega y condiciones de postventa. Deben respetarse la garantía legal y el retracto cuando sean aplicables. [BCN · Ley del Consumidor](https://www.bcn.cl/leychile/navegar?idNorma=1160403) · [BCN · Reglamento](https://www.bcn.cl/leychile/navegar?idNorma=1165504) · [SERNAC · Derechos en comercio electrónico](https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html) | La tienda informa la identidad comercial y los canales confirmados y muestra los montos y plazos ficticios. Para operar se necesita identificar legalmente al proveedor y definir las condiciones comerciales definitivas. |
| Protección de datos personales | La Ley 21.719 modifica la Ley 19.628. La fecha originalmente prevista era el **1 de diciembre de 2026**, que figura en la pauta de INACAP. El artículo único, numeral 2, de la Ley 21.855, publicada el **23 de noviembre de 2026**, sustituyó esa fecha por el **15 de octubre de 2027**. Para la evaluación del **9 de diciembre de 2026** corresponde la Ley 19.628 en su versión vigente a esa fecha, anterior a la reforma. [BCN · Ley 21.855](https://www.bcn.cl/leychile/navegar?idNorma=1230520) · [Diario Oficial · publicación](https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf) · [BCN · Ley 21.719](https://www.bcn.cl/leychile/navegar?idNorma=1209272) · [BCN · Ley 19.628](https://www.bcn.cl/leychile/navegar?idNorma=141599) | El prototipo informa el alcance del almacenamiento, omite datos del comprador en el resumen y conserva las consultas solo en el navegador. Como preparación para la operación comercial, definir responsable, base de licitud y finalidades, pedir solo los datos necesarios, restringir accesos, fijar plazos de conservación y borrado y establecer cómo atender los derechos de las personas. |
| Alcohol y comunicación responsable | El art. 42 de la Ley 19.925 sanciona el expendio o suministro a menores de 18 años en los establecimientos indicados y exige acreditar la identidad de quienes adquieran bebidas alcohólicas. Los arts. 40 bis y 40 ter regulan advertencias y restricciones de publicidad, incluida la dirigida a menores. [BCN · Ley 19.925](https://www.bcn.cl/leychile/navegar?idNorma=220208) | El aviso, la declaración en checkout y la campaña académica de atracción identifican el público adulto. Antes de vender o difundir piezas reales se deben revisar patente, horarios y modalidad permitida, verificación de edad e identidad, y reglas de publicidad y advertencias aplicables al canal. |

El equipo académico mantiene el prototipo y La Previa — Botillería es el nombre comercial informado. Para habilitar una tienda en línea quedan pendientes la identificación legal del proveedor, las tarifas y plazos reales, las condiciones de retiro y despacho, la aprobación de la política de postventa y la asignación de responsabilidades para atención y tratamiento de datos.
