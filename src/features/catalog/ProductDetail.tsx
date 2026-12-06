import { AddProduct } from '../cart/AddProduct'
import { ProductImage } from './ProductImage'
import { categories, formatPrice, stockLabel, type Product } from './products'

export function ProductDetail({ product }: { product?: Product }) {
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
          <div className="detail-conditions"><dt>Condiciones del producto</dt><dd>{product.conditions}</dd></div>
        </dl>
        <AddProduct product={product} />
      </div>
    </div> : <div className="empty mt-4">
      <h1 id="product-title" tabIndex={-1}>Producto no encontrado</h1>
      <p>La ficha solicitada no está en el catálogo de demostración.</p>
    </div>}
  </section>
}
