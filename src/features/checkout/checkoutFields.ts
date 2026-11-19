export interface CheckoutFields {
  name: string
  email: string
  address: string
  adult: boolean
}

export function validateCheckout(fields: CheckoutFields, needsAddress: boolean) {
  const errors: Partial<Record<keyof CheckoutFields, string>> = {}
  const { name, email, address } = fields
  if (!name.trim()) errors.name = 'Escribe un nombre ficticio.'
  else if (!/^\p{L}[\p{L}\p{M} .’'-]+$/u.test(name.trim())) {
    errors.name = 'Usa al menos dos caracteres y empieza con una letra. Evita números.'
  }
  if (!email.trim()) errors.email = 'Escribe un correo ficticio.'
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(email.trim())) {
    errors.email = 'Usa un correo con formato nombre@ejemplo.cl.'
  }
  if (needsAddress && !address.trim()) errors.address = 'Escribe una dirección ficticia para el despacho.'
  else if (needsAddress && (!/\p{L}/u.test(address) || !/\d/.test(address))) {
    errors.address = 'Incluye una calle ficticia y su número.'
  }
  if (!fields.adult) errors.adult = 'Confirma que tienes 18 años o más para esta simulación.'
  return errors
}
