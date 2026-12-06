import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { Product } from '../catalog/products'
import { updateCart, type CartState } from './cart'

interface CartContextValue extends CartState {
  addProduct: (product: Product, sourceId: string) => void
  setQuantity: (product: Product, quantity: number) => void
  adjustQuantity: (product: Product, delta: -1 | 1) => void
  removeProduct: (product: Product) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(updateCart, { cart: [] })
  return <CartContext.Provider value={{
    ...state,
    addProduct: (product, sourceId) => dispatch({ type: 'add', product, sourceId }),
    setQuantity: (product, quantity) => dispatch({ type: 'quantity', product, quantity }),
    adjustQuantity: (product, delta) => dispatch({ type: 'adjust', product, delta }),
    removeProduct: (product) => dispatch({ type: 'remove', product }),
    clearCart: () => dispatch({ type: 'clear' }),
  }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('El carrito requiere CartProvider.')
  return context
}
