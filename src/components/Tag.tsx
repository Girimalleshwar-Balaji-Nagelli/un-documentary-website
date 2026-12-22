import { ReactNode } from 'react'

export const Tag = ({ c, children }: { c?: string; children: ReactNode }) => (
  <p
    className={`inline-block border px-3 py-1 text-xs tracking-widest uppercase mb-6 ${c || 'border-gold text-gold'}`}
  >
    {children}
  </p>
)
