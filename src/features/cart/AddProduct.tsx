import { useId } from 'react'
import { ShoppingBag } from 'lucide-react'
import type { Product } from '../catalog/products'
import { quantityInCart, remainingStock } from './cart'
import { useCart } from './CartProvider'

export function AddProduct({ product, inCatalog = false }: { product: Product; inCatalog?: boolean }) {
  const { cart, addProduct } = useCart()
  const statusId = useId()
  const quantity = quantityInCart(cart, product.id)
  const remaining = remainingStock(product, quantity)
  const atLimit = remaining === 0
  const label = atLimit && inCatalog
    ? quantity > 0 ? 'Stock en el carrito' : 'No disponible'
    : 'Agregar al carrito'

  return <>
    <button
      type="button"
      className={inCatalog ? 'card-add' : 'primary'}
      aria-label={inCatalog ? `${label} · ${product.name}` : undefined}
      aria-disabled={atLimit}
      aria-describedby={statusId}
      onClick={() => { if (!atLimit) addProduct(product) }}
    >
      <ShoppingBag size={17} aria-hidden="true" /> {label}
    </button>
    {inCatalog
      ? <p id={statusId} className="cart-card-quantity">{quantity > 0 && `En el carrito: ${quantity}`}</p>
      : <p id={statusId} className="cart-feedback" role="status">
        {quantity > 0
          ? `En tu carrito de demostración: ${quantity} ${quantity === 1 ? 'unidad' : 'unidades'} de ${product.name}. ${atLimit ? 'Alcanzaste el stock disponible.' : `Puedes agregar ${remaining} más.`}`
          : atLimit ? 'Este producto no se puede agregar al carrito.' : ''}
      </p>}
  </>
}
