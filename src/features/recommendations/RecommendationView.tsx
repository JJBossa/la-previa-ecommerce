import { useState } from 'react'
import { ProductImage } from '../catalog/ProductImage'
import { categories, formatPrice, type Category, type Product } from '../catalog/products'
import { profiles, purchasableRecommendations, relatedProductIds } from './recommendations'

function RecommendationList({ products }: { products: readonly Product[] }) {
  if (products.length === 0) return <p className="empty mt-4">Por ahora no hay sugerencias disponibles.</p>

  return <ul aria-label="Productos recomendados" className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {products.map((product) => <li key={product.id} className="product-card">
      <a className="product-link" href={`#producto/${product.id}`} aria-labelledby={`suggestion-${product.id}`}>
        <ProductImage product={product} />
        <div className="product-info">
          <p className="product-category">{categories[product.category]}</p>
          <h3 id={`suggestion-${product.id}`}>{product.name}</h3>
          <p className="price">{formatPrice(product.price)}</p>
        </div>
      </a>
    </li>)}
  </ul>
}

export function RecommendationView({ products }: { products: readonly Product[] }) {
  const [selected, setSelected] = useState(profiles[0].id)
  const profile = profiles.find(({ id }) => id === selected) ?? profiles[0]
  const suggested = purchasableRecommendations(profile.productIds, products)
  const category = categories[profile.predictedCategory as Category]

  return <section className="wrap cart-view" aria-labelledby="recommendations-title">
    <a className="text-link" href="#catalogo">Volver al catálogo</a>
    <h1 id="recommendations-title" tabIndex={-1}>Recomendaciones por perfil</h1>
    <p className="cart-intro">Modelo supervisado entrenado con preferencias ficticias de adultos. Demostración académica.</p>
    <div className="checkout-field max-w-xs">
      <label htmlFor="fictional-profile">Perfil ficticio</label>
      <select id="fictional-profile" className="recommendation-select"
        value={profile.id} onChange={(event) => setSelected(event.target.value)}>
        {profiles.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
    </div>
    <p role="status" className="cart-intro mt-3">
      Categoría estimada: {category}. Presupuesto: {formatPrice(profile.preferences.budgetClp)}.
      {' '}{suggested.length} {suggested.length === 1 ? 'sugerencia disponible' : 'sugerencias disponibles'}.
    </p>
    <RecommendationList products={suggested} />
  </section>
}

export function RelatedProducts({ productId, products }: { productId: string; products: readonly Product[] }) {
  const suggested = purchasableRecommendations(relatedProductIds(productId), products)
  return <section className="wrap pb-12" aria-labelledby="related-products-title">
    <h2 id="related-products-title" className="text-2xl font-extrabold">Productos relacionados</h2>
    <p className="cart-intro mt-2">Agrupamiento no supervisado por precio, volumen y categoría.</p>
    <RecommendationList products={suggested} />
  </section>
}
