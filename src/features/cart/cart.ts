import type { Product } from '../catalog/products'

export interface CartLine {
  readonly productId: string
  readonly quantity: number
}

export type Cart = readonly CartLine[]

export function quantityInCart(cart: Cart, productId: string) {
  return cart.find((line) => line.productId === productId)?.quantity ?? 0
}

export function remainingStock(product: Product, quantity: number) {
  return product.available ? Math.max(0, product.stock - quantity) : 0
}

export function addUnit(cart: Cart, product: Product): Cart {
  const quantity = quantityInCart(cart, product.id)
  if (remainingStock(product, quantity) === 0) return cart

  if (quantity === 0) return [...cart, { productId: product.id, quantity: 1 }]
  return cart.map((line) =>
    line.productId === product.id ? { ...line, quantity: quantity + 1 } : line,
  )
}
