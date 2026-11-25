import { validateInquiry, type InquiryRepository } from '../features/operations/inquiry'

export const inquiryKeyPrefix = 'la-previa:consulta:v1:'
type InquiryStorage = Pick<Storage, 'getItem' | 'setItem'>

export function createLocalInquiryRepository(getStorage: () => InquiryStorage): InquiryRepository {
  return {
    async save({ id, createdAt, topic, message }) {
      if (!/^AQ-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) ||
        !Number.isFinite(Date.parse(createdAt)) ||
        Object.keys(validateInquiry(topic, message)).length > 0) throw new Error('Consulta no válida.')
      const storage = getStorage()
      const key = inquiryKeyPrefix + id
      if (storage.getItem(key) !== null) throw new Error('La consulta ya está registrada.')
      storage.setItem(key, JSON.stringify({ version: 1, id, createdAt, topic, message: message.trim() }))
    },
  }
}

export const localInquiryRepository = createLocalInquiryRepository(() => window.localStorage)
