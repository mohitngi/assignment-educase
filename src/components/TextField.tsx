type Props = {
  label: string
  required?: boolean
  placeholder?: string
  type?: string
}

export default function TextField({ label, required, placeholder, type = 'text' }: Props) {
  return (
    <label className="ui-field">
      <span className="ui-field__label">
        {label}{required ? <span className="required"> *</span> : ''}
      </span>
      <input className="ui-field__input" placeholder={placeholder} type={type} disabled />
    </label>
  )
}


