import { useRef, useState, type FormEvent } from 'react'
import { BusinessContact, BusinessHours } from '../../components/BusinessDetails'
import { business } from '../../data/business'
import { localInquiryRepository } from '../../data/localInquiryRepository'
import { inquiryTopics, isInquiryTopic, maxInquiryLength, validateInquiry, type InquiryRepository } from './inquiry'
import { OperationsPage } from './OperationsPage'

function InquiryForm({ repository }: { repository: InquiryRepository }) {
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<ReturnType<typeof validateInquiry>>({})
  const [storageError, setStorageError] = useState(false)
  const [savedId, setSavedId] = useState('')
  const [saving, setSaving] = useState(false)
  const lock = useRef(false)
  const topicField = useRef<HTMLSelectElement>(null)
  const messageField = useRef<HTMLTextAreaElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (lock.current) return
    setStorageError(false)
    setSavedId('')
    const problems = validateInquiry(topic, message)
    setErrors(problems)
    if (!isInquiryTopic(topic)) {
      topicField.current?.focus()
      return
    }
    if (problems.message) {
      messageField.current?.focus()
      return
    }

    lock.current = true
    setSaving(true)
    try {
      const id = `AQ-${crypto.randomUUID()}`
      await repository.save({ id, createdAt: new Date().toISOString(), topic, message })
      setTopic('')
      setMessage('')
      setSavedId(id)
    } catch {
      setStorageError(true)
    } finally {
      lock.current = false
      setSaving(false)
    }
  }

  return <form className="operations-panel" aria-labelledby="inquiry-title" noValidate onSubmit={submit}>
    <h2 id="inquiry-title">Registrar una consulta ficticia</h2>
    <p className="cart-intro">Escribe una situación inventada. Evita nombres, teléfonos, direcciones y otros datos personales reales. El formulario guarda la consulta solo en este navegador.</p>
    <div className="checkout-field">
      <label htmlFor="inquiry-topic">Motivo</label>
      <select ref={topicField} id="inquiry-topic" className="operations-select" required disabled={saving}
        value={topic} onChange={(event) => setTopic(event.target.value)}
        aria-invalid={Boolean(errors.topic)} aria-describedby={errors.topic ? 'inquiry-topic-error' : undefined}>
        <option value="">Elige un motivo</option>
        {inquiryTopics.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      {errors.topic && <p id="inquiry-topic-error" className="checkout-error" role="alert">{errors.topic}</p>}
    </div>
    <div className="checkout-field">
      <label htmlFor="inquiry-message">Consulta ficticia</label>
      <textarea ref={messageField} id="inquiry-message" required rows={4} maxLength={maxInquiryLength}
        disabled={saving} value={message} onChange={(event) => setMessage(event.target.value)}
        aria-invalid={Boolean(errors.message)}
        aria-describedby={errors.message ? 'inquiry-example inquiry-message-error' : 'inquiry-example'} />
      <p id="inquiry-example" className="product-format">Ejemplo: ¿Cómo pruebo el retiro de un pedido ficticio?</p>
      {errors.message && <p id="inquiry-message-error" className="checkout-error" role="alert">{errors.message}</p>}
    </div>
    <button type="submit" className="primary" disabled={saving}>
      {saving ? 'Guardando…' : 'Guardar consulta local'}
    </button>
    {storageError && <p role="alert" className="checkout-error">
      No se pudo guardar la consulta. Habilita el almacenamiento local o libera espacio y vuelve a intentar. Conservamos los campos que escribiste.
    </p>}
    <div role="status" className="inquiry-status">
      {savedId && <p>La consulta quedó registrada únicamente en este navegador para la demostración.
        No se envió a un equipo. Código: <strong>{savedId}</strong>.</p>}
    </div>
  </form>
}

export function HelpView() {
  return <OperationsPage title="Ayuda y contacto"
    intro="Encuentra los canales del negocio y las respuestas sobre el funcionamiento de la tienda académica.">
    <section className="operations-panel business-panel" aria-labelledby="business-contact-title">
      <div>
        <h2 id="business-contact-title">Contacto comercial</h2>
        <p>{business.name}</p>
        <p>{business.address}</p>
        <a className="text-link" href={business.links.maps}>Ver ubicación en Google Maps</a>
      </div>
      <div>
        <h3>Horario de atención</h3>
        <BusinessHours />
      </div>
      <div>
        <h3>Canales de contacto</h3>
        <BusinessContact />
        <p className="product-format">WhatsApp y el correo se abren en aplicaciones externas. El envío se realiza desde la aplicación que elijas.</p>
      </div>
    </section>
    <div className="operations-help">
      <section className="operations-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Preguntas frecuentes</h2>
        <details>
          <summary>¿Cómo sé si un producto está disponible?</summary>
          <p>Las fichas muestran el stock ficticio y la disponibilidad. Los ítems agotados o fuera de oferta no se pueden agregar en la demostración.</p>
        </details>
        <details>
          <summary>¿Dónde veo mi pedido de prueba?</summary>
          <p>Guarda el número de confirmación y úsalo en el mismo navegador.</p>
          <a href="#pedido/" className="text-link">Buscar un pedido simulado</a>
        </details>
        <details>
          <summary>¿Qué diferencia hay entre retiro y despacho?</summary>
          <p>El retiro de prueba se calcula sin cargo. El despacho de prueba pide una dirección ficticia. Consulta sus costos, plazos y condiciones.</p>
          <a href="#entrega" className="text-link">Revisar modalidades de entrega</a>
        </details>
        <details>
          <summary>¿Alguien responderá mi consulta?</summary>
          <p>El formulario es un ejercicio local y no envía mensajes ni genera respuestas. Para una consulta comercial puedes usar WhatsApp o correo desde los enlaces de esta página.</p>
        </details>
      </section>
      <InquiryForm repository={localInquiryRepository} />
    </div>
  </OperationsPage>
}
