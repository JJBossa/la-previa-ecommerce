import { ShoppingBag } from 'lucide-react'
import { useCart } from '../cart/CartProvider'
import { quantityInCart, remainingStock } from '../cart/cart'
import { ProductImage } from './ProductImage'
import { categories, formatPrice, stockLabel, type Product } from './products'

export function ProductDetail({ product }: { product?: Product }) {
  const { cart, addProduct } = useCart()

  return <section className="wrap detail" aria-labelledby="product-title">
    <a href="#catalogo" className="text-link">Volver al catálogo</a>
    {product ? <div className="detail-grid">
      <ProductImage product={product} inDetail />
      <div className="detail-info">
        <p className="product-category">{categories[product.category]} · Producto ficticio</p>
        <h1 id="product-title" tabIndex={-1}>{product.name}</h1>
        <p className="detail-description">{product.description}</p>
        <p className="detail-price">{formatPrice(product.price)} <span>CLP por unidad</span></p>
        <dl className="detail-facts">
          <div><dt>Disponibilidad</dt><dd>{stockLabel(product)} · Stock de demostración: {product.stock}</dd></div>
          <div><dt>Presentación</dt><dd>{product.format}</dd></div>
          <div><dt>Condiciones</dt><dd>{product.conditions}</dd></div>
        </dl>
        <AddToCart
          product={product}
          quantity={quantityInCart(cart, product.id)}
          onAdd={addProduct}
        />
      </div>
    </div> : <div className="empty mt-4">
      <h1 id="product-title" tabIndex={-1}>Producto no encontrado</h1>
      <p>La ficha solicitada no está en el catálogo de demostración.</p>
    </div>}
  </section>
}

function AddToCart({ product, quantity, onAdd }: {
  product: Product
  quantity: number
  onAdd: (product: Product) => void
}) {
  const remaining = remainingStock(product, quantity)
  const atLimit = remaining === 0

  return <>
    <button
      type="button"
      className="primary"
      aria-disabled={atLimit}
      aria-describedby="cart-product-status"
      onClick={() => {
        if (!atLimit) onAdd(product)
      }}
    >
      <ShoppingBag size={18} aria-hidden="true" /> Agregar al carrito
    </button>
    <p id="cart-product-status" className="cart-feedback" role="status">
      {quantity > 0
        ? `En tu carrito de demostración: ${quantity} ${quantity === 1 ? 'unidad' : 'unidades'} de ${product.name}. ${atLimit ? 'Alcanzaste el stock disponible.' : `Puedes agregar ${remaining} más.`}`
        : atLimit ? 'Este producto no se puede agregar al carrito.' : ''}
    </p>
  </>
}
