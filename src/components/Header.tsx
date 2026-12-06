import { ShoppingBag } from 'lucide-react'
import { useCart } from '../features/cart/CartProvider'
import { countUnits } from '../features/cart/cart'

export function Brand() {
  return <a className="brand" href="#inicio">
    <img src={`${import.meta.env.BASE_URL}images/la-previa-logo.png`} alt="LA PREVIA BOTILLERÍA" width={1280} height={1280} />
  </a>
}

export function Header({ isCart }: { isCart: boolean }) {
  const { cart } = useCart()
  const units = countUnits(cart)

  return <header className="site-header">
    <div className="wrap header-inner">
      <Brand />
      <div className="header-actions">
        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-1 sm:gap-x-8">
          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#carrito" className="cart-count" aria-current={isCart ? 'page' : undefined}>
            <ShoppingBag size={18} aria-hidden="true" />
            <span>Carrito</span>
            <span className="sr-only"> · Unidades en el carrito de demostración: </span>
            <span className="cart-badge">{units}</span>
          </a>
        </nav>
      </div>
    </div>
  </header>
}
