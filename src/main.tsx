import { StrictMode, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { CircleAlert } from 'lucide-react'
import { BusinessContact } from './components/BusinessDetails'
import { Brand, Header } from './components/Header'
import { business } from './data/business'
import { demoCatalog } from './data/demoCatalog'
import { demoDeliveryOptions } from './data/demoDelivery'
import { localOrderRepository } from './data/localOrderRepository'
import { CartProvider, useCart } from './features/cart/CartProvider'
import { CartView } from './features/cart/CartView'
import { Catalog } from './features/catalog/Catalog'
import { ProductDetail } from './features/catalog/ProductDetail'
import type { Product } from './features/catalog/products'
import { CheckoutView } from './features/checkout/CheckoutView'
import { OrderView } from './features/checkout/OrderView'
import { CampaignView } from './features/operations/CampaignView'
import { DeliveryView } from './features/operations/DeliveryView'
import { HelpView } from './features/operations/HelpView'
import { PolicyView } from './features/operations/PolicyView'
import { RecommendationView, RelatedProducts } from './features/recommendations/RecommendationView'
import './styles.css'

const productPrefix = '#producto/'
const orderPrefix = '#pedido/'
const operationRoutes = [
  { hash: '#entrega', label: 'Entrega y postventa', View: DeliveryView },
  { hash: '#ayuda', label: 'Ayuda y contacto', View: HelpView },
  { hash: '#politicas', label: 'Condiciones y privacidad', View: PolicyView },
  { hash: '#campanas', label: 'Campañas de La Previa', View: CampaignView },
]

function subscribeToHashChange(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function readHash() {
  return window.location.hash
}

type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; products: readonly Product[] }
  | { status: 'error' }

function App() {
  const hash = useSyncExternalStore(subscribeToHashChange, readHash)
  const productId = hash.startsWith(productPrefix) ? hash.slice(productPrefix.length) : null
  const isCart = hash === '#carrito'
  const isCheckout = hash === '#checkout'
  const isRecommendations = hash === '#recomendaciones'
  const orderId = hash.startsWith(orderPrefix) ? hash.slice(orderPrefix.length) : null
  const OperationView = operationRoutes.find((route) => route.hash === hash)?.View
  const subpage = productId !== null || isCart || isCheckout || isRecommendations || orderId !== null || Boolean(OperationView)
  const previousView = useRef({ productId: null as string | null, subpage: false })
  const { feedback } = useCart()
  const showAbControl = new URLSearchParams(window.location.search).get('evaluacion') === 'ab'
  const [catalogCtaVersion, setCatalogCtaVersion] = useState<'A' | 'B'>('A')
  const [deliveryId, setDeliveryId] = useState<string>(demoDeliveryOptions[0].id)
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
    if (catalog.status === 'loading' && orderId === null && !OperationView) return
    if (subpage) {
      let titleId = 'product-title'
      if (orderId !== null) titleId = 'order-title'
      else if (OperationView) titleId = 'operations-title'
      else if (catalog.status === 'ready' && isCheckout) titleId = 'checkout-title'
      else if (catalog.status === 'ready' && isRecommendations) titleId = 'recommendations-title'
      else if (catalog.status === 'ready' && isCart) titleId = 'cart-title'
      document.getElementById(titleId)?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    } else if (previousView.current.subpage) {
      if (hash === '#inicio') {
        document.getElementById('hero-title')?.focus({ preventScroll: true })
        window.scrollTo(0, 0)
      } else {
        const id = previousView.current.productId
        const link = id !== null ? document.getElementById(`link-${id}`) : null
        const focusTarget = link ?? document.getElementById('catalog-title')
        focusTarget?.focus()
      }
    } else if (hash === '#catalogo') {
      document.getElementById('catalogo')?.scrollIntoView()
    }
    previousView.current = { productId, subpage }
  }, [catalog.status, hash, isCart, isCheckout, isRecommendations, OperationView, orderId, productId, subpage])

  return <>
    <a className="skip-link" href="#contenido" onClick={(event) => {
      event.preventDefault()
      document.getElementById('contenido')?.focus()
    }}>Saltar al contenido</a>
    <div id="inicio" className="age-banner flex items-center justify-center gap-2 px-4 text-center">
      <CircleAlert size={15} className="shrink-0" aria-hidden="true" />
      <p>Venta de alcohol solo a mayores de 18 años. Consume con responsabilidad.</p>
    </div>
    <Header isCart={isCart} />
    <main id="contenido" tabIndex={-1}>
      <div hidden={subpage}>
        <section className="wrap hero grid lg:grid-cols-2" aria-labelledby="hero-title">
          <div className="hero-copy flex flex-col items-start justify-center">
            <p className="eyebrow"><span /> BOTILLERÍA CHILENA</p>
            <h1 id="hero-title" tabIndex={-1}>Toda junta<br />parte en <em>La Previa.</em></h1>
            <p className="hero-description">Cervezas, vinos, destilados y opciones sin alcohol para compartir en tu próxima junta.</p>
            <a className="primary" href="#catalogo" data-catalog-cta={showAbControl ? catalogCtaVersion : undefined}>
              Ver catálogo
            </a>
          </div>
          <div className="hero-visual" aria-hidden="true" />
        </section>
        {catalog.status === 'ready' && <Catalog products={catalog.products} />}
      </div>
      <p className="sr-only" role="status" hidden={subpage}>
        {feedback && <span key={feedback.revision}>{feedback.text}</span>}
      </p>
      {isCart && catalog.status === 'ready' && <CartView
        products={catalog.products}
        deliveryId={deliveryId}
        onDeliveryChange={setDeliveryId}
      />}
      {isCheckout && catalog.status === 'ready' && <CheckoutView
        products={catalog.products}
        deliveryId={deliveryId}
        onDeliveryChange={setDeliveryId}
        orders={localOrderRepository}
      />}
      {orderId !== null && <OrderView key={orderId} id={orderId} orders={localOrderRepository} />}
      {OperationView && <OperationView products={catalog.status === 'ready' ? catalog.products : []} />}
      {isRecommendations && catalog.status === 'ready' && <RecommendationView products={catalog.products} />}
      {productId !== null && catalog.status === 'ready' && <ProductDetail
        key={productId}
        product={catalog.products.find((product) => product.id === productId)}
      />}
      {productId !== null && catalog.status === 'ready' && catalog.products.some(({ id }) => id === productId) &&
        <RelatedProducts productId={productId} products={catalog.products} />}
      {orderId === null && !OperationView && catalog.status === 'loading' && <p role="status" className="wrap catalog">Cargando catálogo…</p>}
      {orderId === null && !OperationView && catalog.status === 'error' && <section className="wrap catalog">
        <h1 id="product-title" tabIndex={-1}>Catálogo no disponible</h1>
        <p role="alert">No pudimos cargar los productos de demostración. Recarga la página para reintentar.</p>
      </section>}
    </main>
    <footer className="site-footer">
      <div className="wrap footer-content">
        <div>
          <Brand />
          <p className="footer-demo">Proyecto académico. Productos, precios y pedidos ficticios.</p>
        </div>
        <section className="footer-business" aria-label="Información comercial">
          <h2>{business.name}</h2>
          <a className="text-link" href={business.links.maps} aria-label={`Ver ${business.shortAddress} en Google Maps`}>
            {business.shortAddress}
          </a>
          <BusinessContact compact />
        </section>
        <nav className="operation-nav" aria-label="Información de La Previa">
          <a className="text-link" href="#pedido/">Consultar pedido</a>
          {operationRoutes.map((route) => <a className="text-link" key={route.hash} href={route.hash}
            aria-current={route.hash === hash ? 'page' : undefined}>{route.label}</a>)}
        </nav>
      </div>
      {showAbControl && !subpage && <fieldset className="wrap ab-control">
        <legend>Evaluación A/B</legend>
        <label><input type="radio" name="catalog-cta-version" checked={catalogCtaVersion === 'A'}
          onChange={() => setCatalogCtaVersion('A')} /> Versión A</label>
        <label><input type="radio" name="catalog-cta-version" checked={catalogCtaVersion === 'B'}
          onChange={() => setCatalogCtaVersion('B')} /> Versión B</label>
      </fieldset>}
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><CartProvider><App /></CartProvider></StrictMode>,
)
