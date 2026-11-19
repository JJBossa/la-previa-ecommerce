import type { Product } from './products'

export function ProductImage({ product, inDetail = false }: { product: Product; inDetail?: boolean }) {
  return <div className={`product-art ${product.category}`}>
    <img
      src={product.image}
      alt={inDetail ? `Envase de ${product.name}` : ''}
      width={320}
      height={320}
      loading={inDetail ? 'eager' : 'lazy'}
      decoding="async"
    />
  </div>
}
