import { business } from '../data/business'

export function BusinessHours() {
  return <dl className="business-hours">
    {business.hours.map(({ days, opens, closes, closesNextDay }) => <div key={days}>
      <dt>{days}</dt>
      <dd>{opens} a {closes}{closesNextDay && ' del día siguiente'}</dd>
    </div>)}
  </dl>
}

export function BusinessContact({ compact = false }: { compact?: boolean }) {
  return <ul className={compact ? 'business-links' : 'business-links business-links-stacked'}>
    <li><a className="text-link" href={business.links.phone}>
      Llamar{!compact && ` al ${business.phoneLabel}`}
    </a></li>
    <li><a className="text-link" href={business.links.whatsapp}>Abrir WhatsApp</a></li>
    <li><a className="text-link" href={business.links.email}>
      {compact ? 'Escribir por correo' : business.email}
    </a></li>
  </ul>
}
