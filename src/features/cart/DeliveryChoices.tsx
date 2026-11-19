import { demoDeliveryOptions } from '../../data/demoDelivery'
import { formatPrice } from '../catalog/products'

export function DeliveryChoices({ value, onChange, disabled }: {
  value: string
  onChange: (id: string) => void
  disabled?: boolean
}) {
  return <fieldset className="delivery-options" disabled={disabled}>
    <legend>Modalidad de entrega</legend>
    {demoDeliveryOptions.map((option) => <label key={option.id} className="delivery-option">
      <input type="radio" name="delivery" value={option.id} checked={value === option.id}
        onChange={() => onChange(option.id)} />
      <span>
        <strong>{option.name}</strong>
        <span className="delivery-estimate">{option.estimate} · {formatPrice(option.cost)}</span>
      </span>
    </label>)}
  </fieldset>
}
