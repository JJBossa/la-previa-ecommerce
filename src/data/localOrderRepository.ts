import { isOrderId, isSavedOrder, type OrderRepository } from '../features/checkout/order'

const prefix = 'la-previa:pedido:v1:'
type OrderStorage = Pick<Storage, 'getItem' | 'setItem'>

export function createLocalOrderRepository(getStorage: () => OrderStorage): OrderRepository {
  return {
    async save(order) {
      if (!isSavedOrder(order, order.id)) throw new Error('El pedido no es válido.')
      const storage = getStorage()
      const key = prefix + order.id
      if (storage.getItem(key) !== null) throw new Error('El identificador ya existe.')
      storage.setItem(key, JSON.stringify(order))
    },
    async find(id) {
      if (!isOrderId(id)) return { status: 'missing' }
      const canonicalId = `LP-${id.slice(3).toLowerCase()}`
      let raw: string | null
      try {
        raw = getStorage().getItem(prefix + canonicalId)
      } catch {
        return { status: 'unavailable' }
      }
      if (raw === null) return { status: 'missing' }
      try {
        const value: unknown = JSON.parse(raw)
        return isSavedOrder(value, canonicalId) ? { status: 'found', order: value } : { status: 'corrupt' }
      } catch {
        return { status: 'corrupt' }
      }
    },
  }
}

export const localOrderRepository = createLocalOrderRepository(() => window.localStorage)
