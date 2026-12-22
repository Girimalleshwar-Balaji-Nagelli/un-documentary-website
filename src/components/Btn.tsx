import { ReactNode } from 'react'

export const Btn = ({
  on,
  children,
  onClick,
}: {
  on?: boolean
  children: ReactNode
  onClick: () => void
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 border text-sm transition ${on ? 'bg-gold text-navy border-gold' : 'border-gold/40 text-mute hover:border-gold'}`}
  >
    {children}
  </button>
)
