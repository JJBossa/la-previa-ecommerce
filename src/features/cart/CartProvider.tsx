import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { Product } from '../catalog/products'
import { updateCart, type CartState } from './cart'

interface CartContextValue extends CartState {
  addProduct: (product: Product) => void
  setQuantity: (product: Product, quantity: number) => void
  removeProduct: (product: Product) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(updateCart, { cart: [] })
  return <CartContext.Provider value={{
    ...state,
    addProduct: (product) => dispatch({ type: 'add', product }),
    setQuantity: (product, quantity) => dispatch({ type: 'quantity', product, quantity }),
    removeProduct: (product) => dispatch({ type: 'remove', product }),
    clearCart: () => dispatch({ type: 'clear' }),
  }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('El carrito requiere CartProvider.')
  return context
}
