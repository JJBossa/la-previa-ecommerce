import type { DeliveryOption } from '../features/cart/totals'

export const demoDeliveryOptions = [
  { id: 'retiro', name: 'Retiro en tienda', estimate: 'Listo en 30–60 minutos', cost: 0 },
  { id: 'despacho', name: 'Despacho local simulado', estimate: 'Entrega en 60–120 minutos', cost: 2990 },
] as const satisfies readonly DeliveryOption[]
