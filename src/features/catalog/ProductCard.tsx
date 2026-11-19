import { AddProduct } from '../cart/AddProduct'
import { ProductImage } from './ProductImage'
import { categories, formatPrice, stockLabel, type Product } from './products'

export function ProductCard({ product }: { product: Product }) {
  const titleId = `title-${product.id}`

  return <article className="product-card">
    <a
      id={`link-${product.id}`}
      className="product-link"
      href={`#producto/${product.id}`}
      aria-labelledby={titleId}
    >
      <ProductImage product={product} />
      <div className="product-info">
        <p className="product-category">{categories[product.category]}</p>
        <h3 id={titleId}>{product.name}</h3>
        <p className="product-format">{product.format}</p>
        <div className="product-summary">
          <p className="price">{formatPrice(product.price)}</p>
          <p className="product-format">{stockLabel(product)}</p>
        </div>
      </div>
    </a>
    <div className="product-card-actions"><AddProduct product={product} inCatalog /></div>
  </article>
}
