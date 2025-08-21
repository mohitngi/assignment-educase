type ButtonProps = {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  full?: boolean
}

export default function Button({ children, variant = 'primary', disabled, onClick, type = 'button', full }: ButtonProps) {
  return (
    <button
      type={type}
      className={`ui-button ${variant} ${full ? 'full' : ''}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}


