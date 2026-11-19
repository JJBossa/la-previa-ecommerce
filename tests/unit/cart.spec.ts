import { expect, test } from '@playwright/test'
import { countUnits, quantityInCart, quantityProblem, remainingStock, updateCart, type CartState } from '../../src/features/cart/cart'
import type { Product } from '../../src/features/catalog/products'

const product: Product = {
  id: 'producto-prueba',
  name: 'Producto de prueba',
  category: 'sin-alcohol',
  description: 'Datos ficticios',
  image: 'prueba.png',
  format: 'Unidad',
  price: 2190,
  stock: 2,
  available: true,
  conditions: 'Solo para pruebas',
}
const empty: CartState = { cart: [] }

test('agrega y agrupa repetidos sin modificar el estado anterior', () => {
  const first = updateCart(empty, { type: 'add', product })
  const second = updateCart(first, { type: 'add', product })
  expect(empty.cart).toEqual([])
  expect(first.cart).toEqual([{ productId: product.id, quantity: 1 }])
  expect(second.cart).toEqual([{ productId: product.id, quantity: 2 }])
  expect(countUnits(second.cart)).toBe(2)
  expect(quantityInCart(second.cart, 'ausente')).toBe(0)
})

test('conserva la cantidad al intentar agregar o editar por encima del stock', () => {
  const first = updateCart(empty, { type: 'add', product })
  const full = updateCart(first, { type: 'quantity', product, quantity: 2 })
  expect(remainingStock(product, 1)).toBe(1)
  expect(remainingStock(product, 2)).toBe(0)
  for (const action of [{ type: 'add', product }, { type: 'quantity', product, quantity: 3 }] as const) {
    const result = updateCart(full, action)
    expect(result.cart).toBe(full.cart)
    expect(result.feedback?.text).toContain('hasta 2 unidades')
  }
})

test('rechaza cantidades no enteras, no positivas y fuera del rango seguro', () => {
  const initial = updateCart(empty, { type: 'add', product })
  for (const quantity of [0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    expect(quantityProblem(product, quantity)).toContain('cantidad entera')
    const result = updateCart(initial, { type: 'quantity', product, quantity })
    expect(result.cart).toBe(initial.cart)
    expect(result.feedback?.text).toContain('cantidad entera')
  }
})

test('rechaza productos agotados y productos fuera de oferta con existencias', () => {
  for (const unavailable of [{ ...product, stock: 0 }, { ...product, available: false }]) {
    expect(remainingStock(unavailable, 0)).toBe(0)
    const result = updateCart(empty, { type: 'add', product: unavailable })
    expect(result.cart).toEqual([])
    expect(result.feedback?.text).toContain('no está disponible')
  }
})

test('editar un producto ausente conserva el carrito vacío', () => {
  const result = updateCart(empty, { type: 'quantity', product, quantity: 1 })
  expect(result.cart).toEqual([])
  expect(result.feedback?.text).toContain('ya no está en el carrito')
})

test('elimina una línea y vacía las restantes', () => {
  const other = { ...product, id: 'otro' }
  const first = updateCart(empty, { type: 'add', product })
  const both = updateCart(first, { type: 'add', product: other })
  const removed = updateCart(both, { type: 'remove', product })
  expect(removed.cart).toEqual([{ productId: other.id, quantity: 1 }])
  const cleared = updateCart(removed, { type: 'clear' })
  expect(cleared.cart).toEqual([])
  expect(countUnits(cleared.cart)).toBe(0)
  expect(cleared.feedback?.text).toContain('quedó vacío')
})
