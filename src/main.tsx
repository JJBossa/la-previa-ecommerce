import { StrictMode, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { CircleAlert } from 'lucide-react'
import { Brand, Header } from './components/Header'
import { demoCatalog } from './data/demoCatalog'
import { CartProvider } from './features/cart/CartProvider'
import { Catalog } from './features/catalog/Catalog'
import { ProductDetail } from './features/catalog/ProductDetail'
import type { Product } from './features/catalog/products'
import './styles.css'

const productPrefix = '#producto/'

function subscribeToHashChange(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function readProductId() {
  return window.location.hash.startsWith(productPrefix)
    ? window.location.hash.slice(productPrefix.length)
    : null
}

type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; products: readonly Product[] }
  | { status: 'error' }

function App() {
  const productId = useSyncExternalStore(subscribeToHashChange, readProductId)
  const previousProductId = useRef<string | null>(null)
  const [catalog, setCatalog] = useState<CatalogState>({ status: 'loading' })

  useEffect(() => {
    let active = true
    demoCatalog.list().then((products) => {
      if (active) setCatalog({ status: 'ready', products })
    }).catch(() => {
      if (active) setCatalog({ status: 'error' })
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (catalog.status === 'loading') return
    if (productId !== null) {
      document.getElementById('product-title')?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    } else if (previousProductId.current !== null) {
      if (window.location.hash === '#inicio') {
        document.getElementById('hero-title')?.focus({ preventScroll: true })
        window.scrollTo(0, 0)
      } else {
        const link = document.getElementById(`link-${previousProductId.current}`)
        const focusTarget = link ?? document.getElementById('catalog-title')
        focusTarget?.focus()
      }
    } else if (window.location.hash === '#catalogo') {
      document.getElementById('catalogo')?.scrollIntoView()
    }
    previousProductId.current = productId
  }, [catalog.status, productId])

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <div id="inicio" className="age-banner flex items-center justify-center gap-2 px-4 text-center">
      <CircleAlert size={15} className="shrink-0" aria-hidden="true" />
      <p>Venta de alcohol solo a mayores de 18 años. Consume con responsabilidad.</p>
    </div>
    <Header />
    <main id="contenido" tabIndex={-1}>
      <div hidden={productId !== null}>
        <section className="wrap hero grid lg:grid-cols-2" aria-labelledby="hero-title">
          <div className="hero-copy flex flex-col items-start justify-center">
            <p className="eyebrow"><span /> BOTILLERÍA CHILENA</p>
            <h1 id="hero-title" tabIndex={-1}>Toda junta<br />parte en <em>La Previa.</em></h1>
            <p className="hero-description">Cervezas, vinos, destilados y opciones sin alcohol para compartir en tu próxima junta.</p>
            <a className="primary" href="#catalogo">Ver catálogo</a>
          </div>
          <div className="hero-visual" aria-hidden="true" />
        </section>
        {catalog.status === 'ready' && <Catalog products={catalog.products} />}
      </div>
      {productId !== null && catalog.status === 'ready' && <ProductDetail
        key={productId}
        product={catalog.products.find((product) => product.id === productId)}
      />}
      {catalog.status === 'loading' && <p role="status" className="wrap catalog">Cargando catálogo…</p>}
      {catalog.status === 'error' && <section className="wrap catalog">
        <h1 id="product-title" tabIndex={-1}>Catálogo no disponible</h1>
        <p role="alert">No pudimos cargar los productos de demostración. Recarga la página para reintentar.</p>
      </section>}
    </main>
    <footer className="site-footer">
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <Brand />
        <p>Proyecto académico. Productos y precios ficticios.</p>
      </div>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><CartProvider><App /></CartProvider></StrictMode>,
)
