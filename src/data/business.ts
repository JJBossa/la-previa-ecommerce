const street = 'Lautaro 982'
const commune = 'Santa Juana'
const address = `${street}, ${commune}, Región del Biobío, Chile`
const phoneParts = ['+56', '9', '7755', '7599']
const phone = phoneParts.join('')
const email = 'bossajuanjose@gmail.com'

export const business = {
  name: 'La Previa — Botillería',
  address,
  shortAddress: `${street}, ${commune}`,
  deliveryArea: commune,
  phoneLabel: phoneParts.join(' '),
  email,
  links: {
    phone: `tel:${phone}`,
    email: `mailto:${email}`,
    whatsapp: `https://wa.me/${phone.slice(1)}`,
    maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  },
  hours: [
    { days: 'Domingo a jueves', opens: '10:00', closes: '01:00', closesNextDay: true },
    { days: 'Viernes y sábado', opens: '10:00', closes: '02:00', closesNextDay: true },
  ],
} as const
