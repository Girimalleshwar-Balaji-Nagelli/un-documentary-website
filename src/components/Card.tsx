import { ReactNode } from 'react'

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`border border-gold/30 bg-navy/60 p-6 ${className}`}>{children}</div>
)
