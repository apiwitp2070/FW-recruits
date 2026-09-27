import type { ComponentType } from 'react'
import { CompactViewIcon, FullViewIcon } from './Icons'

export type View = 'full' | 'compact'

interface Props {
  value: View
  onChange: (view: View) => void
}

const OPTIONS: [View, string, ComponentType][] = [
  ['full', 'Full view', FullViewIcon],
  ['compact', 'Compact view', CompactViewIcon]
]

export default function ViewToggle({ value, onChange }: Props) {
  return (
    <div className="viewToggle" role="group" aria-label="Card view">
      {OPTIONS.map(([v, label, Icon]) => (
        <button
          key={v}
          className={v === value ? 'on' : ''}
          aria-pressed={v === value}
          aria-label={label}
          title={label}
          onClick={() => onChange(v)}
        >
          <Icon />
        </button>
      ))}
    </div>
  )
}
