interface Props<T extends string> {
  options: [T, string][]
  value: T
  onChange: (value: T) => void
}

export default function Chips<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <>
      {options.map(([v, label]) => (
        <button key={v} className={`chip ${v === value ? 'on' : ''}`} onClick={() => onChange(v)}>
          {label}
        </button>
      ))}
    </>
  )
}
