type Chip = {
  id: string
  label: string
}

export default function CategoryChips(props: { items: Chip[]; activeId?: string; onSelect?: (id: string) => void }) {
  const { items, activeId, onSelect } = props
  return (
    <div className="chips">
      {items.map((chip) => (
        <button
          key={chip.id}
          className={`chip${chip.id === activeId ? ' active' : ''}`}
          onClick={() => onSelect?.(chip.id)}
        >
          {chip.label}
        </button>
      ))}
    </div>
  )
}


