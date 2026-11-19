import { expect, test } from '@playwright/test'
import { createLocalOrderRepository } from '../../src/data/localOrderRepository'
import { validateCheckout } from '../../src/features/checkout/checkoutFields'
import { buildOrder, prepareOrderItems } from '../../src/features/checkout/order'
import type { Product } from '../../src/features/catalog/products'

const id = 'LP-12345678-1234-4234-8234-123456789abc'
const date = '2026-11-19T05:30:00.000Z'
const item = { productId: 'test', name: 'Producto Demo', quantity: 2, unitPrice: 500 }
const delivery = { id: 'retiro', name: 'Retiro en tienda', estimate: '30–60 minutos', cost: 0 }

function fixtures() {
  const records = new Map<string, string>()
  const orders = createLocalOrderRepository(() => ({
    getItem: (key) => records.get(key) ?? null,
    setItem: (key, value) => { records.set(key, value) },
  }))
  return { orders, records }
}

test('valida la dirección solo para despacho y exige confirmación de edad', () => {
  const fields = { name: 'Cliente Demo', email: 'cliente@example.com', address: '', adult: false }
  expect(validateCheckout(fields, true)).toMatchObject({ adult: expect.any(String), address: expect.any(String) })
  expect(validateCheckout({ ...fields, adult: true }, false)).toEqual({})
})

test('revalida existencia y stock antes de construir el pedido', () => {
  const product: Product = {
    id: item.productId, name: item.name, price: item.unitPrice, stock: 2, available: true,
    category: 'sin-alcohol', description: 'Demo', format: 'Lata', image: 'demo.png', conditions: 'Ficticio',
  }
  expect(prepareOrderItems([], [product]).error).toContain('Agrega un producto')
  expect(prepareOrderItems([{ productId: item.productId, quantity: 2 }], []).error).toContain('ya no está')
  expect(prepareOrderItems([{ productId: item.productId, quantity: 3 }], [product]).error).toContain('stock')
  expect(prepareOrderItems([{ productId: item.productId, quantity: 2 }], [product]).items).toEqual([item])
})

test('el pedido conserva una copia de precio, cantidades y entrega y no se sobrescribe', async () => {
  const { orders } = fixtures()
  const mutableItem = { ...item }
  const mutableDelivery = { ...delivery }
  const order = buildOrder(id, date, [mutableItem], mutableDelivery)
  mutableItem.unitPrice = 700
  mutableDelivery.cost = 100
  await orders.save(order)
  await expect(orders.save(buildOrder(id, date, [mutableItem], mutableDelivery))).rejects.toThrow('ya existe')
  expect(await orders.find(id)).toEqual({
    status: 'found',
    order: { ...order, items: [item], delivery, subtotal: 1000, total: 1000 },
  })
})

test('rechaza versiones y totales inválidos y distingue almacenamiento bloqueado', async () => {
  const { orders, records } = fixtures()
  expect(await orders.find(id)).toEqual({ status: 'missing' })
  const order = buildOrder(id, date, [item], delivery)
  await orders.save(order)
  const [key] = records.keys()
  for (const change of [{ version: 2 }, { total: 123 }, { items: [{ ...item, quantity: 0 }] }]) {
    records.set(key, JSON.stringify({ ...order, ...change }))
    expect(await orders.find(id)).toEqual({ status: 'corrupt' })
  }
  const blocked = createLocalOrderRepository(() => { throw new Error('Bloqueado') })
  expect(await blocked.find(id)).toEqual({ status: 'unavailable' })
  await expect(blocked.save(order)).rejects.toThrow('Bloqueado')
})
