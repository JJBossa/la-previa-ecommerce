import { useRef, useState, type FormEvent } from 'react'
import { business } from '../../data/business'
import { demoDeliveryOptions } from '../../data/demoDelivery'
import { useCart } from '../cart/CartProvider'
import { DeliveryChoices } from '../cart/DeliveryChoices'
import { calculateTotals } from '../cart/totals'
import type { Product } from '../catalog/products'
import { validateCheckout, type CheckoutFields } from './checkoutFields'
import { buildOrder, prepareOrderItems, type OrderRepository } from './order'
import { OrderSummary } from './OrderSummary'

const fields = {
  name: { label: 'Nombre ficticio', type: 'text', maxLength: 80, placeholder: 'Cliente Demo' },
  email: { label: 'Correo ficticio', type: 'email', maxLength: 120, placeholder: 'cliente@example.com' },
  address: { label: 'Dirección ficticia', type: 'text', maxLength: 160, placeholder: 'Calle de prueba 123' },
} as const

export function CheckoutView({ products, deliveryId, onDeliveryChange, orders }: {
  products: readonly Product[]
  deliveryId: string
  onDeliveryChange: (id: string) => void
  orders: OrderRepository
}) {
  const { cart, clearCart } = useCart()
  const [values, setValues] = useState<CheckoutFields>({ name: '', email: '', address: '', adult: false })
  const [errors, setErrors] = useState<ReturnType<typeof validateCheckout>>({})
  const [storageError, setStorageError] = useState('')
  const [saving, setSaving] = useState(false)
  const savingLock = useRef(false)
  const delivery = demoDeliveryOptions.find((option) => option.id === deliveryId) ?? demoDeliveryOptions[0]
  const needsAddress = delivery.id === 'despacho'
  const prepared = prepareOrderItems(cart, products)
  const totals = prepared.items && calculateTotals(prepared.items, delivery.cost)
  const hasErrors = Object.keys(errors).some((field) => field !== 'address' || needsAddress)
  const visibleFields: (keyof typeof fields)[] = needsAddress ? ['name', 'email', 'address'] : ['name', 'email']

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (savingLock.current || !prepared.items) return
    setStorageError('')
    const nextErrors = validateCheckout(values, needsAddress)
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`checkout-${firstError}`)?.focus()
      return
    }

    savingLock.current = true
    setSaving(true)
    try {
      const id = `LP-${crypto.randomUUID()}`
      const order = buildOrder(id, new Date().toISOString(), prepared.items, delivery)
      await orders.save(order)
      clearCart()
      window.location.hash = `pedido/${id}`
    } catch {
      setStorageError('No se guardó el pedido. Habilita el almacenamiento local del navegador o libera espacio y vuelve a intentar.')
    } finally {
      savingLock.current = false
      setSaving(false)
    }
  }

  return <section className="wrap cart-view" aria-labelledby="checkout-title">
    <a className="text-link" href="#carrito">Volver al carrito</a>
    <h1 id="checkout-title" tabIndex={-1}>Checkout de demostración</h1>
    <p className="cart-intro">Compra académica. Usa datos ficticios. El simulador no solicita información bancaria ni realiza cobros.</p>
    {prepared.items && totals ? <form className="cart-layout checkout-form" noValidate autoComplete="off" onSubmit={submit}>
      <div className="cart-summary checkout-fields">
        <h2>Datos ficticios de compra</h2>
        <DeliveryChoices value={delivery.id} onChange={onDeliveryChange} disabled={saving} />
        {hasErrors && <p className="checkout-error" role="alert">Corrige los campos indicados. Los datos ingresados se conservan.</p>}
        {visibleFields.map((key) => <div className="checkout-field" key={key}>
          <label htmlFor={`checkout-${key}`}>{fields[key].label}</label>
          {key === 'address' && <p id="checkout-address-help" className="product-format">
            Este despacho simula un pedido dentro de {business.deliveryArea}. Ingresa una dirección inventada. El costo y el plazo son de demostración.
          </p>}
          <input id={`checkout-${key}`} type={fields[key].type} placeholder={fields[key].placeholder}
            maxLength={fields[key].maxLength} required disabled={saving} value={values[key]}
            aria-invalid={Boolean(errors[key])}
            aria-describedby={[key === 'address' && 'checkout-address-help', errors[key] && `error-${key}`].filter(Boolean).join(' ') || undefined}
            onChange={(event) => setValues({ ...values, [key]: event.target.value })} />
          {errors[key] && <p className="checkout-error" id={`error-${key}`}>{errors[key]}</p>}
        </div>)}
        <div className="checkout-age">
          <label>
            <input id="checkout-adult" type="checkbox" required disabled={saving} checked={values.adult}
              aria-invalid={Boolean(errors.adult)} aria-describedby={errors.adult ? 'checkout-age-help error-adult' : 'checkout-age-help'}
              onChange={(event) => setValues({ ...values, adult: event.target.checked })} />
            Confirmo que tengo 18 años o más
          </label>
          <p id="checkout-age-help" className="product-format">Esta declaración es solo para la simulación. Una venta real requiere verificar la edad.</p>
          {errors.adult && <p className="checkout-error" id="error-adult">{errors.adult}</p>}
        </div>
      </div>
      <section className="cart-summary" aria-labelledby="checkout-summary">
        <h2 id="checkout-summary">Resumen y pago simulado</h2>
        <p className="product-format">{delivery.name} · {delivery.estimate}</p>
        <OrderSummary items={prepared.items} deliveryCost={totals.delivery} subtotal={totals.subtotal} total={totals.total} />
        {storageError && <p className="checkout-error" role="alert">{storageError}</p>}
        <button className="primary checkout-cta" type="submit" disabled={saving}>
          {saving ? 'Guardando pedido…' : 'Confirmar compra simulada'}
        </button>
      </section>
    </form> : <div className="empty cart-empty">
      <h2>Checkout no disponible</h2>
      <p>{prepared.error}</p>
      <a className="primary" href="#catalogo">Explorar catálogo</a>
    </div>}
  </section>
}
