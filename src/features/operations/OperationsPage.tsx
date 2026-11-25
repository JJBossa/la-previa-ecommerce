import type { ReactNode } from 'react'

export function OperationsPage({ title, intro, children }: {
  title: string
  intro: string
  children: ReactNode
}) {
  return <section className="wrap cart-view operations-page" aria-labelledby="operations-title">
    <a className="text-link" href="#catalogo">Volver al catálogo</a>
    <h1 id="operations-title" tabIndex={-1}>{title}</h1>
    <p className="cart-intro operations-intro">{intro}</p>
    {children}
  </section>
}
