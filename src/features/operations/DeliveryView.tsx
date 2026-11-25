import { Store, Truck } from 'lucide-react'
import { BusinessHours } from '../../components/BusinessDetails'
import { business } from '../../data/business'
import { demoDeliveryOptions } from '../../data/demoDelivery'
import { formatPrice } from '../catalog/products'
import { OperationsPage } from './OperationsPage'

export function DeliveryView() {
  return <OperationsPage title="Entrega y postventa"
    intro="Compara los costos y plazos ficticios antes de elegir la modalidad de tu pedido de prueba.">
    <div className="operations-options">
      {demoDeliveryOptions.map((option) => {
        const Icon = option.id === 'retiro' ? Store : Truck
        return <section key={option.id} className="operations-panel" aria-labelledby={`delivery-${option.id}`}>
          <Icon className="operations-icon" aria-hidden="true" size={24} />
          <h2 id={`delivery-${option.id}`}>{option.name}</h2>
          <dl className="operations-facts">
            <div><dt>Costo simulado</dt><dd>{formatPrice(option.cost)}</dd></div>
            <div><dt>Plazo simulado</dt><dd>{option.estimate}</dd></div>
          </dl>
          <div className="delivery-business">
            {option.id === 'retiro' ? <>
              <h3>Ubicación y horario del local</h3>
              <p>{business.shortAddress}</p>
              <a className="text-link" href={business.links.maps}>Ver ubicación en Google Maps</a>
              <BusinessHours />
              <p>La dirección es una referencia para retiro en tienda. El pedido de prueba no genera una reserva ni una preparación.</p>
            </> : <>
              <h3>Cobertura comercial</h3>
              <p>El negocio realiza despachos exclusivamente dentro de {business.deliveryArea}, Chile.</p>
              <p>El checkout pide una dirección ficticia. El costo y el plazo indicados son de demostración. Confirma las condiciones comerciales con el negocio.</p>
              <a className="text-link" href="#ayuda">Ver canales de contacto</a>
            </>}
          </div>
        </section>
      })}
    </div>
    <div className="operations-copy">
      <section aria-labelledby="after-confirmation">
        <h2 id="after-confirmation">Después de confirmar</h2>
        <p>La tienda muestra el número del pedido y guarda una copia local del resumen. Puedes recuperarlo en el mismo navegador con el número. La confirmación corresponde al ejercicio y no genera un cobro, una reserva ni una preparación física.</p>
        <a href="#pedido/" className="text-link">Buscar mi pedido simulado</a>
      </section>
      <section aria-labelledby="after-sales">
        <h2 id="after-sales">Cambios, devoluciones y cancelaciones</h2>
        <p>Antes de confirmar puedes editar el carrito. Después puedes ensayar una solicitud desde Ayuda y contacto. Quedará como registro local y el pedido original conservará su estado. Como el ejercicio no cobra ni entrega productos, no hay una devolución de dinero o productos que procesar.</p>
        <h3 className="after-sales-proposal">Propuesta comercial pendiente de revisión y aprobación del propietario</h3>
        <ul className="operations-list">
          <li>Se propone recibir solicitudes de cancelación antes de que comience la preparación o, si ya comenzó, antes de la entrega, según lo que todavía sea posible gestionar.</li>
          <li>Ante un producto incorrecto, dañado o defectuoso, se propone revisar el pedido y ofrecer una solución que respete los derechos del consumidor aplicables.</li>
          <li>La cancelación voluntaria es independiente de la garantía legal y del derecho a retracto cuando correspondan. Los canales comerciales están en <a href="#ayuda" className="text-link">Ayuda y contacto</a>.</li>
        </ul>
        <a href="#ayuda" className="text-link">Registrar una consulta de postventa</a>
      </section>
    </div>
  </OperationsPage>
}
