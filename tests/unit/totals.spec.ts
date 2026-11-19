import { expect, test } from '@playwright/test'
import { calculateTotals, lineSubtotal } from '../../src/features/cart/totals'

const first = { quantity: 3, unitPrice: 2190 }
const second = { quantity: 2, unitPrice: 1190 }

test('calcula el subtotal de una línea en pesos enteros', () => {
  expect(lineSubtotal(first)).toBe(6570)
  expect(lineSubtotal(second)).toBe(2380)
})

test('calcula recogida y añade una sola vez el costo fijo de despacho', () => {
  expect(calculateTotals([first, second], 0)).toEqual({ subtotal: 8950, delivery: 0, total: 8950 })
  expect(calculateTotals([first, second], 2990)).toEqual({ subtotal: 8950, delivery: 2990, total: 11940 })
})

test('recalcula el total cuando cambia la cantidad y conserva el costo de despacho', () => {
  const updated = { ...first, quantity: 1 }
  expect(calculateTotals([updated, second], 2990)).toEqual({ subtotal: 4570, delivery: 2990, total: 7560 })
})

test('el carrito vacío tiene subtotal, entrega y total de cero en ambas modalidades', () => {
  for (const cost of [0, 2990]) {
    expect(calculateTotals([], cost)).toEqual({ subtotal: 0, delivery: 0, total: 0 })
  }
})
