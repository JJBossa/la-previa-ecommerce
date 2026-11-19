import { quantityProblem, resolveCartItems, type Cart } from '../cart/cart'
import { calculateTotals, type DeliveryOption } from '../cart/totals'
import type { Product } from '../catalog/products'

export interface OrderItem {
  productId: string
  name: string
  quantity: number
  unitPrice: number
}

export interface DemoOrder {
  version: 1
  id: string
  createdAt: string
  status: 'confirmado'
  simulated: true
  items: OrderItem[]
  delivery: DeliveryOption
  subtotal: number
  total: number
}

export type OrderLookup =
  | { status: 'found'; order: DemoOrder }
  | { status: 'missing' | 'corrupt' | 'unavailable' }

export interface OrderRepository {
  save(order: DemoOrder): Promise<void>
  find(id: string): Promise<OrderLookup>
}

export function isOrderId(id: string) {
  return /^LP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
}

export function prepareOrderItems(cart: Cart, products: readonly Product[]) {
  const items = resolveCartItems(cart, products)
  if (cart.length === 0) return { error: 'Agrega un producto al carrito para continuar.' }
  if (cart.length !== items.length) return { error: 'Un producto ya no está en el catálogo. Revisa el carrito.' }

  for (const { product, quantity } of items) {
    const problem = quantityProblem(product, quantity)
    if (problem) return { error: `${problem} Revisa el carrito antes de continuar.` }
  }

  return {
    items: items.map(({ product, quantity, unitPrice }) => ({
      productId: product.id, name: product.name, quantity, unitPrice,
    })),
  }
}

export function buildOrder(id: string, createdAt: string, items: OrderItem[], delivery: DeliveryOption): DemoOrder {
  const { subtotal, total } = calculateTotals(items, delivery.cost)
  return {
    version: 1, id, createdAt, status: 'confirmado', simulated: true,
    items: items.map((item) => ({ ...item })),
    delivery: { ...delivery }, subtotal, total,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isInteger(value: unknown, minimum = 0): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= minimum
}

function isOrderItem(value: unknown): value is OrderItem {
  return isRecord(value) && hasText(value.productId) && hasText(value.name) &&
    isInteger(value.quantity, 1) && isInteger(value.unitPrice, 1)
}

function isDelivery(value: unknown): value is DeliveryOption {
  return isRecord(value) && hasText(value.id) && hasText(value.name) &&
    hasText(value.estimate) && isInteger(value.cost)
}

export function isSavedOrder(value: unknown, id: string): value is DemoOrder {
  if (!isRecord(value) || value.version !== 1 || value.id !== id || !isOrderId(id) ||
    value.status !== 'confirmado' || value.simulated !== true ||
    !hasText(value.createdAt) || !Number.isFinite(Date.parse(value.createdAt)) ||
    !isDelivery(value.delivery) || !Array.isArray(value.items) ||
    value.items.length === 0 || !value.items.every(isOrderItem) ||
    !isInteger(value.subtotal) || !isInteger(value.total)) return false

  const ids = new Set(value.items.map(({ productId }) => productId))
  const calculated = calculateTotals(value.items, value.delivery.cost)
  return ids.size === value.items.length && calculated.subtotal === value.subtotal && calculated.total === value.total
}
