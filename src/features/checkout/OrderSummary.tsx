import { formatPrice } from '../catalog/products'
import type { OrderItem } from './order'

export function OrderSummary({ items, subtotal, deliveryCost, total }: {
  items: readonly OrderItem[]
  subtotal: number
  deliveryCost: number
  total: number
}) {
  return <>
    <ul className="checkout-items" aria-label="Productos del pedido">
      {items.map(({ productId, name, quantity, unitPrice }) => <li key={productId}>
        <strong>{name}</strong>
        <span>{quantity} × {formatPrice(unitPrice)}</span>
      </li>)}
    </ul>
    <dl className="cart-totals">
      <div><dt>Subtotal de productos</dt><dd>{formatPrice(subtotal)}</dd></div>
      <div><dt>Costo de entrega</dt><dd>{formatPrice(deliveryCost)}</dd></div>
      <div className="cart-total"><dt>Total final</dt><dd aria-live="polite">{formatPrice(total)}</dd></div>
    </dl>
  </>
}
