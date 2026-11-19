export interface DeliveryOption {
  id: string
  name: string
  estimate: string
  cost: number
}

interface PricedLine {
  quantity: number
  unitPrice: number
}

export function lineSubtotal({ quantity, unitPrice }: PricedLine) {
  return quantity * unitPrice
}

export function calculateTotals(lines: readonly PricedLine[], deliveryCost: number) {
  const subtotal = lines.reduce((sum, line) => sum + lineSubtotal(line), 0)
  const delivery = lines.length > 0 ? deliveryCost : 0
  return { subtotal, delivery, total: subtotal + delivery }
}
