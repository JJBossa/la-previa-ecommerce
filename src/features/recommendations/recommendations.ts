import output from '../../data/recommendations.json' with { type: 'json' }
import type { Product } from '../catalog/products'

export const profiles = output.profiles
const clusters: Record<string, { group: number; relatedProductIds: string[] }> = output.clusters.products

export function purchasableRecommendations(ids: readonly string[], products: readonly Product[]) {
  const purchasable = new Map(products
    .filter(({ available, stock }) => available && stock > 0)
    .map((product) => [product.id, product]))
  return ids.flatMap((id) => {
    const product = purchasable.get(id)
    return product ? [product] : []
  }).slice(0, 3)
}

export function relatedProductIds(id: string): readonly string[] {
  return clusters[id]?.relatedProductIds ?? []
}
