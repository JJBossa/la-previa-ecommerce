import { useId, useRef, useState, type FormEvent } from 'react'
import { Minus, Plus } from 'lucide-react'
import { demoDeliveryOptions } from '../../data/demoDelivery'
import { ProductImage } from '../catalog/ProductImage'
import { formatPrice, type Product } from '../catalog/products'
import { countUnits, quantityProblem, resolveCartItems } from './cart'
import { useCart } from './CartProvider'
import { DeliveryChoices } from './DeliveryChoices'
import { calculateTotals, lineSubtotal } from './totals'

export function CartView({ products, deliveryId, onDeliveryChange }: {
  products: readonly Product[]
  deliveryId: string
  onDeliveryChange: (id: string) => void
}) {
  const { cart, feedback, clearCart, removeProduct } = useCart()
  const title = useRef<HTMLHeadingElement>(null)
  const delivery = demoDeliveryOptions.find((option) => option.id === deliveryId) ?? demoDeliveryOptions[0]
  const items = resolveCartItems(cart, products)
  const units = countUnits(cart)
  const totals = calculateTotals(items, delivery.cost)

  return <section className="wrap cart-view" aria-labelledby="cart-title">
    <a className="text-link" href="#catalogo">Volver al catálogo</a>
    <h1 ref={title} id="cart-title" tabIndex={-1}>Carrito de compras</h1>
    <p className="cart-intro">Demostración. Precios, costos y plazos ficticios.</p>
    <p className="cart-operation" role="status">
      {feedback && <span key={feedback.revision}>{feedback.text}</span>}
    </p>
    {items.length === 0 ? <div className="empty cart-empty">
      <h2>Tu carrito está vacío</h2>
      <p>Explora el catálogo para agregar productos.</p>
      <a className="primary" href="#catalogo">Explorar catálogo</a>
    </div> : <div className="cart-layout">
      <div className="cart-items">
        <div className="cart-items-heading">
          <h2>{units} {units === 1 ? 'unidad' : 'unidades'} en el carrito</h2>
          <button className="text-link" type="button" onClick={() => {
            title.current?.focus()
            clearCart()
          }}>Vaciar carrito</button>
        </div>
        <ul className="cart-lines">
          {items.map(({ product, quantity, unitPrice }) => <li key={product.id} className="cart-line">
            <ProductImage product={product} />
            <div className="cart-line-content">
              <h3><a href={`#producto/${product.id}`}>{product.name}</a></h3>
              <p className="product-format">{product.format}</p>
              <dl className="cart-line-prices">
                <div><dt>Precio unitario</dt><dd>{formatPrice(unitPrice)}</dd></div>
                <div><dt>Subtotal</dt><dd>{formatPrice(lineSubtotal({ quantity, unitPrice }))}</dd></div>
              </dl>
              <div className="cart-line-actions">
                <QuantityForm product={product} quantity={quantity} />
                <button type="button" className="text-link" aria-label={`Eliminar ${product.name}`} onClick={() => {
                  title.current?.focus()
                  removeProduct(product)
                }}>Eliminar</button>
              </div>
            </div>
          </li>)}
        </ul>
      </div>
      <aside className="cart-summary" aria-labelledby="cart-summary-title">
        <h2 id="cart-summary-title">Resumen del carrito</h2>
        <DeliveryChoices value={delivery.id} onChange={onDeliveryChange} />
        <a href="#entrega" className="text-link">Ver condiciones de entrega</a>
        <dl className="cart-totals">
          <div><dt>Subtotal de productos</dt><dd>{formatPrice(totals.subtotal)}</dd></div>
          <div><dt>Costo de entrega</dt><dd>{formatPrice(totals.delivery)}</dd></div>
          <div className="cart-total"><dt>Total final</dt><dd aria-live="polite">{formatPrice(totals.total)}</dd></div>
        </dl>
        <a href="#checkout" className="primary checkout-cta">Ir al checkout</a>
      </aside>
    </div>}
  </section>
}

function QuantityForm({ product, quantity }: { product: Product; quantity: number }) {
  const { setQuantity, adjustQuantity } = useCart()
  const inputId = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<string>()
  const cannotDecrease = Boolean(quantityProblem(product, quantity - 1))
  const cannotIncrease = Boolean(quantityProblem(product, quantity + 1))

  function step(delta: -1 | 1) {
    if (delta === -1 ? cannotDecrease : cannotIncrease) return
    setDraft(null)
    setError(undefined)
    adjustQuantity(product, delta)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = (draft ?? String(quantity)).trim()
    const requested = /^[+-]?[0-9]+$/.test(value) ? Number(value) : NaN
    const problem = quantityProblem(product, requested)
    setError(problem)
    if (!problem) setDraft(null)
    setQuantity(product, requested)
  }

  return <form className="quantity-form" onSubmit={submit}>
    <label htmlFor={inputId}>Cantidad<span className="sr-only"> de {product.name}</span></label>
    <div className="quantity-controls">
      <div className="quantity-stepper">
        <button type="button" className="card-add" aria-label={`Disminuir cantidad de ${product.name}`}
          aria-disabled={cannotDecrease} onClick={() => step(-1)}><Minus size={18} aria-hidden="true" /></button>
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          value={draft ?? quantity}
          aria-invalid={Boolean(error)}
          aria-describedby={`${inputId}-help`}
          onChange={(event) => {
            setDraft(event.target.value)
            setError(undefined)
          }}
        />
        <button type="button" className="card-add" aria-label={`Aumentar cantidad de ${product.name}`}
          aria-disabled={cannotIncrease} onClick={() => step(1)}><Plus size={18} aria-hidden="true" /></button>
      </div>
      <button type="submit" className="card-add" aria-label={`Actualizar cantidad de ${product.name}`}>Actualizar</button>
    </div>
    <p id={`${inputId}-help`} className="quantity-help">{error ?? `Máximo ${product.stock} por stock.`}</p>
  </form>
}
