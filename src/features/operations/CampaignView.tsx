import { Brand } from '../../components/Header'
import { ProductImage } from '../catalog/ProductImage'
import type { Product } from '../catalog/products'
import { OperationsPage } from './OperationsPage'

export function CampaignView({ products }: { products: readonly Product[] }) {
  const tonic = products.find(({ id }) => id === 'onda-tonica')

  return <OperationsPage title="Campañas de La Previa"
    intro="Dos piezas académicas para personas adultas. El catálogo y la ficha destacada son de demostración. Estas campañas no ofrecen promociones reales.">
    <div className="campaigns">
      <article className="campaign-piece" aria-label="Campaña A de atracción">
        <div className="campaign-content">
          <Brand />
          <h2>Toda junta parte en <span className="whitespace-nowrap">La Previa.</span></h2>
          <p>Explora cervezas, vinos, destilados y alternativas sin alcohol para compartir.</p>
          <a className="primary" href="#catalogo">Explorar el catálogo</a>
          <p className="campaign-note">Pieza académica · +18 · Consume con responsabilidad.</p>
        </div>
        <div className="hero-visual campaign-art" aria-hidden="true" />
      </article>
      <article className="campaign-piece campaign-orientation" aria-label="Campaña B de orientación de compra">
        <div className="campaign-content">
          <Brand />
          <h2>¿Buscas algo sin alcohol?</h2>
          <p>La Onda Tónica Original es una opción cítrica y amarga para servir fría. Consulta su formato y condiciones en la ficha.</p>
          {tonic
            ? <a className="primary" href={`#producto/${tonic.id}`}>Ver ficha de Onda Tónica Original</a>
            : <p>La ficha destacada no está disponible en el catálogo.</p>}
          <p className="campaign-note">Pieza académica · Producto de demostración.</p>
        </div>
        {tonic && <ProductImage product={tonic} inDetail />}
      </article>
    </div>
  </OperationsPage>
}
