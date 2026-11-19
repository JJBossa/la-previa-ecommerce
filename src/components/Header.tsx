import { Beer, ShoppingBag } from 'lucide-react'
import { useCart } from '../features/cart/CartProvider'

export function Brand() {
  return <a className="brand inline-flex items-center gap-2.5" href="#inicio">
    <span className="brand-icon"><Beer size={21} aria-hidden="true" /></span>
    <span>LA PREVIA<span className="brand-dot">.</span><small>BOTILLERÍA</small></span>
  </a>
}

export function Header() {
  const { cart } = useCart()
  const units = cart.reduce((total, line) => total + line.quantity, 0)

  return <header className="site-header">
    <div className="wrap header-inner">
      <Brand />
      <div className="header-actions">
        <nav aria-label="Navegación principal" className="flex items-center gap-3 sm:gap-8">
          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo</a>
        </nav>
        <p className="cart-count">
          <ShoppingBag size={18} aria-hidden="true" />
          <span className="sr-only">Unidades en el carrito de demostración: </span>
          <span>{units}</span>
        </p>
      </div>
    </div>
  </header>
}
