import { useRef, useState } from 'react'
import { Beer, Grape, LayoutGrid, Martini, Search, Sparkles, X } from 'lucide-react'
import { ProductCard } from './ProductCard'
import { categories, filterProducts, type CategoryFilter, type Product } from './products'

const filters = [
  { id: 'all', name: 'Todo', icon: LayoutGrid },
  { id: 'cervezas', name: categories.cervezas, icon: Beer },
  { id: 'destilados', name: categories.destilados, icon: Martini },
  { id: 'vinos', name: categories.vinos, icon: Grape },
  { id: 'sin-alcohol', name: categories['sin-alcohol'], icon: Sparkles },
] as const

export function Catalog({ products }: { products: readonly Product[] }) {
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const visible = filterProducts(products, query, category)
  const hasFilters = query !== '' || category !== 'all'

  function clearSearch() {
    searchRef.current?.focus()
    setQuery('')
  }

  return <section id="catalogo" className="wrap catalog" aria-labelledby="catalog-title">
    <div className="catalog-heading flex flex-wrap items-end justify-between gap-5">
      <div>
        <h2 id="catalog-title" tabIndex={-1}>Explora el catálogo</h2>
        <p>Catálogo de demostración. Productos, precios y stock ficticios.</p>
      </div>
      <div className="search">
        <Search size={18} aria-hidden="true" />
        <label className="sr-only" htmlFor="product-search">Buscar productos por nombre</label>
        <input ref={searchRef} id="product-search" type="search" maxLength={80} placeholder="Buscar productos por nombre" value={query} onChange={(event) => setQuery(event.target.value)} />
        {query && <button type="button" aria-label="Limpiar búsqueda" onClick={clearSearch}><X size={17} aria-hidden="true" /></button>}
      </div>
    </div>
    <div className="filters flex flex-wrap gap-2.5" role="group" aria-label="Filtrar por categoría">
      {filters.map(({ id, name, icon: Icon }) =>
        <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)}>
          <Icon size={16} aria-hidden="true" /> {name}
        </button>,
      )}
    </div>
    <div className="catalog-results">
      <p className="result-count" role="status">
        {visible.length} {visible.length === 1 ? 'producto' : 'productos'}
        {visible.length === 0 && ' · Sin coincidencias'}
      </p>
      <a className="text-link" href="#recomendaciones">Ver recomendaciones por perfil</a>
      {hasFilters && <button type="button" className="text-link" onClick={() => {
        clearSearch()
        setCategory('all')
      }}>Restablecer filtros</button>}
    </div>
    {visible.length === 0
      ? <p className="empty">No encontramos productos. Prueba otra búsqueda o categoría.</p>
      : <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>}
  </section>
}
