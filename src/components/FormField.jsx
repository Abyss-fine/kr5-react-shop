export default function FormField({ id, label, error, wide = false, children }) {
  return (
    <div className={wide ? 'field field--wide' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${id}-error` : undefined,
      })}
      <span className="field-error" id={`${id}-error`}>{error}</span>
    </div>
  )
}
