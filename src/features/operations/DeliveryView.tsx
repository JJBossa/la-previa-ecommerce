import { Store, Truck } from 'lucide-react'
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
          <p>{option.id === 'retiro'
            ? 'Para simular el retiro, conserva el número de pedido y consulta la modalidad en la confirmación. La demostración no habilita un punto de retiro.'
            : 'El checkout pide una dirección ficticia para simular el despacho. El pedido guarda la modalidad y su plazo. La demostración no genera un envío.'}</p>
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
        <p>Una operación comercial necesitaría condiciones y plazos reales, un canal atendido y un procedimiento que respete los derechos del consumidor.</p>
        <a href="#ayuda" className="text-link">Registrar una consulta de postventa</a>
      </section>
    </div>
  </OperationsPage>
}
