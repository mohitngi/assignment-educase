type Option = { id: string; label: string }

export default function RadioGroup({ label, required, options }: { label: string; required?: boolean; options: Option[] }) {
  return (
    <fieldset className="ui-radio">
      <legend className="ui-radio__legend">{label}{required ? ' *' : ''}</legend>
      <div className="ui-radio__row">
        {options.map((opt) => (
          <label key={opt.id} className="ui-radio__option">
            <input name="radio" type="radio" disabled />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}


