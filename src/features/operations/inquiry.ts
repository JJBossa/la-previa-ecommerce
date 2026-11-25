export const inquiryTopics = ['Productos', 'Pedido simulado', 'Retiro', 'Despacho', 'Cambios o cancelaciones'] as const
export type InquiryTopic = typeof inquiryTopics[number]
export const maxInquiryLength = 500

export interface DemoInquiry {
  id: string
  createdAt: string
  topic: InquiryTopic
  message: string
}

export interface InquiryRepository {
  save(inquiry: DemoInquiry): Promise<void>
}

export function isInquiryTopic(value: string): value is InquiryTopic {
  return inquiryTopics.some((topic) => topic === value)
}

export function validateInquiry(topic: string, message: string) {
  const errors: { topic?: string; message?: string } = {}
  if (!isInquiryTopic(topic)) errors.topic = 'Selecciona el motivo de la consulta.'
  const length = message.trim().length
  if (length < 10) errors.message = 'Describe la consulta ficticia en al menos 10 caracteres.'
  else if (length > maxInquiryLength) errors.message = `Usa hasta ${maxInquiryLength} caracteres.`
  return errors
}
