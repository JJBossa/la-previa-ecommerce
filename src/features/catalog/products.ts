export const categories = {
  cervezas: 'Cervezas',
  destilados: 'Destilados',
  vinos: 'Vinos',
  'sin-alcohol': 'Sin alcohol',
}

export type Category = keyof typeof categories
export type CategoryFilter = Category | 'all'

export interface Product {
  readonly id: string
  readonly name: string
  readonly category: Category
  readonly description: string
  readonly image: string
  readonly format: string
  readonly price: number
  readonly stock: number
  readonly available: boolean
  readonly conditions: string
}

export interface CatalogRepository {
  list(): Promise<readonly Product[]>
}

const currency = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' })

export function formatPrice(price: number) {
  return currency.format(price)
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-CL').trim()
}

export function filterProducts(products: readonly Product[], query: string, category: CategoryFilter) {
  const term = normalize(query)
  return products.filter((product) =>
    (category === 'all' || product.category === category) &&
    normalize(product.name).includes(term),
  )
}

export function stockLabel(product: Product) {
  if (!product.available) return 'No disponible'
  return product.stock > 0 ? 'Disponible' : 'Agotado'
}
