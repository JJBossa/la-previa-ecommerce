import data from './products.json'
import { categories, type CatalogRepository, type Product } from '../features/catalog/products'

function isProduct(value: unknown): value is Product {
  if (value === null || typeof value !== 'object') return false

  const item = value as Record<string, unknown>
  const textFields = ['name', 'description', 'image', 'format', 'conditions']

  return typeof item.id === 'string' &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) &&
    typeof item.category === 'string' &&
    Object.hasOwn(categories, item.category) &&
    textFields.every((field) => typeof item[field] === 'string' && item[field].trim().length > 0) &&
    typeof item.price === 'number' && Number.isSafeInteger(item.price) && item.price > 0 &&
    typeof item.stock === 'number' && Number.isSafeInteger(item.stock) && item.stock >= 0 &&
    typeof item.available === 'boolean'
}

export function parseDemoProducts(input: unknown): readonly Product[] {
  if (!Array.isArray(input)) throw new Error('El catálogo debe ser una lista de productos.')

  const ids = new Set<string>()
  return input.map((item: unknown, index) => {
    if (!isProduct(item)) throw new Error(`Producto inválido en la posición ${index + 1}.`)
    if (ids.has(item.id)) throw new Error(`Identificador duplicado: ${item.id}.`)
    ids.add(item.id)
    return item
  })
}

export const demoCatalog: CatalogRepository = {
  async list() {
    return parseDemoProducts(data).map((product) => ({
      ...product,
      image: `${import.meta.env.BASE_URL}${product.image}`,
    }))
  },
}
