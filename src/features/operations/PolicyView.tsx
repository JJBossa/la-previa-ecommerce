import { business } from '../../data/business'
import { OperationsPage } from './OperationsPage'

export function PolicyView() {
  return <OperationsPage title="Condiciones y privacidad"
    intro="La Previa es una demostración académica de comercio electrónico para la Evaluación 3 de INACAP.">
    <div className="operations-copy">
      <section aria-labelledby="demo-owner">
        <h2 id="demo-owner">Responsable de la demostración</h2>
        <p>El equipo académico del proyecto La Previa mantiene este prototipo. El negocio se identifica con el nombre comercial <strong>{business.name}</strong>. La identificación legal del proveedor en una futura tienda en línea queda pendiente.</p>
        <a href="#ayuda" className="text-link">Ver información y contacto comercial</a>
      </section>
      <section aria-labelledby="demo-terms">
        <h2 id="demo-terms">Condiciones de compra de prueba</h2>
        <p>Los precios, existencias, costos y plazos son ficticios. Antes de confirmar se muestran el subtotal, el costo de entrega y el total simulado. El simulador no solicita datos bancarios, no procesa cobros y no entrega productos.</p>
        <p>La venta de alcohol a menores de 18 años está prohibida. El aviso y la declaración de mayoría de edad del checkout ilustran el control en la demostración. Para operar se requiere establecer un proceso efectivo de verificación de edad e identidad.</p>
        <a href="#entrega" className="text-link">Revisar condiciones de entrega y postventa</a>
      </section>
      <section aria-labelledby="demo-privacy">
        <h2 id="demo-privacy">Datos y almacenamiento local</h2>
        <ul className="operations-list">
          <li>El checkout usa datos de ejemplo para validar el formulario. El nombre, el correo y la dirección no se guardan en el resumen del pedido.</li>
          <li>El navegador conserva el pedido simulado y las consultas ficticias para demostrar el registro y la recuperación local. Las consultas no se transmiten ni generan una respuesta.</li>
          <li>Los perfiles de recomendación son sintéticos. La selección de un perfil no crea una cuenta ni registra datos de clientes.</li>
          <li>Puedes eliminar los pedidos y consultas al borrar los datos de este sitio desde tu navegador. Evita introducir datos personales reales, especialmente en un equipo compartido.</li>
        </ul>
      </section>
      <section aria-labelledby="reference-laws">
        <h2 id="reference-laws">Marco chileno de referencia</h2>
        <p>Para una tienda real, la Ley 19.496 y el Reglamento de Comercio Electrónico regulan información previa, costo total, despacho y postventa. La Ley 19.925 establece reglas de expendio de alcohol, incluida la restricción de edad.</p>
        <p>La pauta de INACAP recoge la fecha originalmente prevista para la Ley 21.719, el 1 de diciembre de 2026. La Ley 21.855, publicada el 23 de noviembre de 2026, postergó la vigencia de la reforma al <strong>15 de octubre de 2027</strong>.</p>
        <p>Para la evaluación del 9 de diciembre de 2026 resulta aplicable la Ley 19.628 en su versión vigente a esa fecha, anterior a la reforma de la Ley 21.719.</p>
        <p>Para preparar una futura operación comercial se recomienda definir la finalidad del tratamiento, pedir solo los datos necesarios, limitar el acceso y la conservación, y prever cómo atender los derechos de las personas. Los procesos comerciales requieren revisión jurídica y operativa.</p>
        <ul className="operations-list">
          <li><a className="text-link" href="https://www.sernac.cl/portal/618/w3-propertyvalue-20982.html">SERNAC · Derechos en comercio electrónico</a></li>
          <li><a className="text-link" href="https://www.bcn.cl/leychile/navegar?idNorma=1165504">BCN · Reglamento de Comercio Electrónico</a></li>
          <li><a className="text-link" href="https://www.bcn.cl/leychile/navegar?idNorma=141599">BCN · Ley 19.628 sobre protección de la vida privada</a></li>
          <li><a className="text-link" href="https://www.bcn.cl/leychile/navegar?idNorma=1209272">BCN · Ley 21.719 sobre datos personales</a></li>
          <li><a className="text-link" href="https://www.bcn.cl/leychile/navegar?idNorma=1230520">BCN · Ley 21.855 y nueva fecha de vigencia</a></li>
          <li><a className="text-link" href="https://www.bcn.cl/leychile/navegar?idNorma=220208">BCN · Ley 19.925 sobre bebidas alcohólicas</a></li>
        </ul>
      </section>
    </div>
  </OperationsPage>
}
