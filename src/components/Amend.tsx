import { useState } from 'react'
import { Card } from './Card'

export function Amend() {
  const k = [
    'GA adopts by two-thirds',
    'Two-thirds of member states ratify',
    'United States ratifies',
    'United Kingdom ratifies',
    'France ratifies',
    'Russia ratifies',
    'China ratifies',
  ]
  const [c, setC] = useState(k.map(() => false))
  const miss = k.filter((_, i) => !c[i])
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-2">
        {k.map((x, i) => (
          <button
            key={x}
            onClick={() => setC(c.map((y, j) => (j === i ? !y : y)))}
            className={`w-full text-left border p-3 ${c[i] ? 'bg-gold/15 border-gold' : 'border-mute/30'}`}
          >
            {c[i] ? '✔' : '○'} {x}
          </button>
        ))}
      </div>
      <Card>
        <p className={`font-serif text-2xl ${miss.length ? 'text-[#E26A72]' : 'text-gold'}`}>
          {miss.length ? 'Amendment cannot enter into force' : 'Amendment enters into force'}
        </p>
        <p className="text-mute mt-2">
          {miss.length ? `Missing: ${miss.join('; ')}.` : 'All conditions of Article 108 are met.'}
        </p>
        <p className="mt-4 text-sm">
          Publicly backing a country's membership is diplomacy. Ratifying a Charter amendment is
          law, and any single permanent member can stop it.
        </p>
      </Card>
    </div>
  )
}
