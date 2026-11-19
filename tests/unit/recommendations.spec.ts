import { expect, test } from '@playwright/test'
import type { Product } from '../../src/features/catalog/products'
import { purchasableRecommendations } from '../../src/features/recommendations/recommendations'

const product: Product = {
  id: 'primero', name: 'Primero', category: 'sin-alcohol', description: 'Demo',
  image: 'demo.png', format: 'Lata', price: 1000, stock: 2, available: true, conditions: 'Ficticio',
}

test('elimina agotados, fuera de oferta y desconocidos antes de tomar los tres primeros', () => {
  const catalog = [
    product, { ...product, id: 'segundo' }, { ...product, id: 'tercero' }, { ...product, id: 'cuarto' },
    { ...product, id: 'agotado', stock: 0 }, { ...product, id: 'retirado', available: false },
  ]
  const ids = ['agotado', 'tercero', 'retirado', 'desconocido', 'segundo', 'primero', 'cuarto']
  expect(purchasableRecommendations(ids, catalog).map(({ id }) => id)).toEqual(['tercero', 'segundo', 'primero'])
  expect(purchasableRecommendations(['agotado', 'retirado'], catalog)).toEqual([])
})
