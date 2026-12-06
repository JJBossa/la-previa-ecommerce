import { useId } from 'react'
import { ShoppingBag } from 'lucide-react'
import type { Product } from '../catalog/products'
import { quantityInCart, remainingStock } from './cart'
import { useCart } from './CartProvider'

export function AddProduct({ product, inCatalog = false }: { product: Product; inCatalog?: boolean }) {
  const { cart, addProduct, feedback } = useCart()
  const statusId = useId()
  const quantity = quantityInCart(cart, product.id)
  const remaining = remainingStock(product, quantity)
  const atLimit = remaining === 0
  const justAdded = feedback?.addedFrom === statusId
  const canGoToCart = quantity > 0 && (justAdded || atLimit || !inCatalog)
  const label = atLimit && inCatalog
    ? quantity > 0 ? 'Stock en el carrito' : 'No disponible'
    : 'Agregar al carrito'

  return <>
    <button
      type="button"
      className={inCatalog ? 'card-add' : 'primary detail-add'}
      aria-label={inCatalog ? `${label} · ${product.name}` : undefined}
      aria-disabled={atLimit}
      aria-describedby={statusId}
      onClick={() => { if (!atLimit) addProduct(product, statusId) }}
    >
      <ShoppingBag size={17} aria-hidden="true" /> {label}
    </button>
    <div className={justAdded ? 'cart-feedback cart-feedback-added' : 'cart-feedback'}>
      {justAdded && <p><strong>Agregaste {product.name}.</strong></p>}
      <p id={statusId} className="cart-card-quantity">
        {quantity > 0 ? `En el carrito: ${quantity}` : !inCatalog && atLimit ? 'Este producto no se puede agregar al carrito.' : ''}
      </p>
      {quantity > 0 && atLimit && <p>Alcanzaste el stock disponible.</p>}
      {!inCatalog && quantity > 0 && !atLimit && <p>Puedes agregar {remaining} más.</p>}
      {canGoToCart && <div className="cart-feedback-actions">
        <a className="text-link" href="#carrito">Ir al carrito</a>
        {!inCatalog && <a className="text-link" href="#catalogo">Seguir comprando</a>}
      </div>}
    </div>
    {!inCatalog && <p className="sr-only" role="status">
      {justAdded && <span key={feedback.revision}>{feedback.text}</span>}
    </p>}
  </>
}
