import { useEffect, useState, type FormEvent } from 'react'
import { isOrderId, type OrderLookup, type OrderRepository } from './order'
import { OrderSummary } from './OrderSummary'

const lookupMessages = {
  missing: 'No encontramos el pedido en este navegador. Revisa el número y usa el mismo navegador de la compra simulada.',
  corrupt: 'El pedido guardado está dañado y no se puede mostrar.',
  unavailable: 'No se pudo leer el almacenamiento local. Habilítalo en el navegador y vuelve a intentar.',
}

const dateFormat = new Intl.DateTimeFormat('es-CL', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Santiago',
})

export function OrderView({ id, orders }: { id: string; orders: OrderRepository }) {
  const [lookup, setLookup] = useState<OrderLookup>()
  const [query, setQuery] = useState('')
  const [queryError, setQueryError] = useState(false)

  useEffect(() => {
    if (!id) return
    let active = true
    orders.find(id).then((result) => {
      if (active) setLookup(result)
    }).catch(() => {
      if (active) setLookup({ status: 'unavailable' })
    })
    return () => { active = false }
  }, [id, orders])

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const number = query.trim()
    if (!isOrderId(number)) {
      setQueryError(true)
      document.getElementById('order-number-input')?.focus()
      return
    }
    window.location.hash = `pedido/LP-${number.slice(3).toLowerCase()}`
  }

  return <section className="wrap cart-view" aria-labelledby="order-title">
    <a className="text-link" href="#catalogo">Volver al catálogo</a>
    <h1 id="order-title" tabIndex={-1}>{id ? 'Confirmación del pedido' : 'Consultar pedido simulado'}</h1>
    {!id ? <form className="cart-summary order-panel" onSubmit={search} noValidate>
      <p>Consulta un pedido de prueba guardado en este navegador.</p>
      <div className="checkout-field">
        <label htmlFor="order-number-input">Número de pedido</label>
        <input id="order-number-input" value={query} onChange={(event) => {
          setQuery(event.target.value)
          setQueryError(false)
        }} maxLength={50} required aria-invalid={queryError}
        aria-describedby={queryError ? 'order-number-help' : undefined} />
      </div>
      {queryError && <p role="alert" id="order-number-help" className="checkout-error">Escribe el número completo que comienza con LP-.</p>}
      <button className="primary" type="submit">Buscar pedido</button>
    </form> : !lookup ? <p role="status">Buscando pedido…</p> : lookup.status !== 'found' ?
      <div className="empty order-panel">
        <p role="alert">{lookupMessages[lookup.status]}</p>
        <a className="text-link" href="#pedido/">Consultar otro pedido</a>
      </div> : <div className="cart-summary order-panel">
        <p className="order-notice">Pedido ficticio confirmado. No se realizó ningún cobro real.</p>
        <dl className="detail-facts order-facts">
          <div><dt>Número de pedido</dt><dd data-order-number>{lookup.order.id}</dd></div>
          <div><dt>Estado</dt><dd>Confirmado</dd></div>
          <div><dt>Fecha</dt><dd><time dateTime={lookup.order.createdAt}>{dateFormat.format(new Date(lookup.order.createdAt))}</time></dd></div>
          <div><dt>Modalidad</dt><dd>{lookup.order.delivery.name}</dd></div>
          <div><dt>Plazo ficticio</dt><dd>{lookup.order.delivery.estimate}</dd></div>
        </dl>
        <OrderSummary items={lookup.order.items} subtotal={lookup.order.subtotal}
          deliveryCost={lookup.order.delivery.cost} total={lookup.order.total} />
        <p className="product-format mt-4">Guarda el número o la dirección de esta página para recuperar el pedido en este navegador.</p>
        <a className="text-link" href="#pedido/">Consultar otro pedido</a>
      </div>}
  </section>
}
