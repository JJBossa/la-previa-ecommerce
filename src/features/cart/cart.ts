import type { Product } from '../catalog/products'

export interface CartLine {
  readonly productId: string
  readonly quantity: number
}

export type Cart = readonly CartLine[]

export function resolveCartItems(cart: Cart, products: readonly Product[]) {
  return cart.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    return product ? [{ product, quantity: line.quantity, unitPrice: product.price }] : []
  })
}

export function countUnits(cart: Cart) {
  return cart.reduce((total, line) => total + line.quantity, 0)
}

export function quantityInCart(cart: Cart, productId: string) {
  return cart.find((line) => line.productId === productId)?.quantity ?? 0
}

export function remainingStock(product: Product, quantity: number) {
  return product.available ? Math.max(0, product.stock - quantity) : 0
}

export function quantityProblem(product: Product, quantity: number) {
  if (!product.available || product.stock === 0) {
    return `${product.name} no está disponible.`
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    return 'Ingresa una cantidad entera mayor o igual a 1.'
  }
  if (quantity > product.stock) {
    return `El stock de ${product.name} permite hasta ${product.stock} unidades.`
  }
}

function replaceQuantity(cart: Cart, productId: string, quantity: number): Cart {
  return cart.map((line) =>
    line.productId === productId ? { ...line, quantity } : line,
  )
}

type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'quantity'; product: Product; quantity: number }
  | { type: 'remove'; product: Product }
  | { type: 'clear' }

export interface CartState {
  cart: Cart
  feedback?: { text: string; revision: number }
}

export function updateCart(state: CartState, action: CartAction): CartState {
  const { cart } = state
  function result(next: Cart, text: string): CartState {
    return {
      cart: next,
      feedback: { text, revision: (state.feedback?.revision ?? 0) + 1 },
    }
  }

  if (action.type === 'clear') return result([], 'El carrito quedó vacío.')

  const { product } = action
  const current = quantityInCart(cart, product.id)
  if (action.type === 'remove') {
    return result(cart.filter((line) => line.productId !== product.id), `Eliminaste ${product.name} del carrito.`)
  }
  if (action.type === 'quantity' && current === 0) {
    return result(cart, `${product.name} ya no está en el carrito.`)
  }

  const quantity = action.type === 'add' ? current + 1 : action.quantity
  const problem = quantityProblem(product, quantity)
  if (problem) return result(cart, problem)

  const next = current === 0
    ? [...cart, { productId: product.id, quantity }]
    : replaceQuantity(cart, product.id, quantity)
  const text = action.type === 'add'
    ? `Agregaste ${product.name}. Cantidad en el carrito: ${quantity}.`
    : `Cantidad de ${product.name} actualizada a ${quantity}.`
  return result(next, text)
}
