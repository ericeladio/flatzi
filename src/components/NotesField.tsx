interface NotesFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}

export function NotesField({
  id,
  label,
  value,
  onChange,
  placeholder = 'Loose thoughts, gotchas, questions for later.',
  rows = 3,
}: NotesFieldProps) {
  return (
    <div className="notes-field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="textarea"
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
