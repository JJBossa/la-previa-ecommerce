import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { Product } from '../catalog/products'
import { addUnit, type Cart } from './cart'

interface CartContextValue {
  cart: Cart
  addProduct: (product: Product) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, addProduct] = useReducer(addUnit, [])
  return <CartContext.Provider value={{ cart, addProduct }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('El carrito requiere CartProvider.')
  return context
}
