import { useState } from 'react'
import { Card } from './Card'
import { P5 } from '../data/un'

export function Veto() {
  const m = [
    ...P5.map((p) => p[0]),
    ...Array.from({ length: 10 }, (_, i) => `Elected member ${i + 1}`),
  ]
  const [v, setV] = useState(m.map(() => 'Y'))
  const cyc = (i: number) =>
    setV(v.map((x, j) => (j !== i ? x : x === 'Y' ? 'N' : x === 'N' ? 'A' : 'Y')))
  const yes = v.filter((x) => x === 'Y').length
  const vetoes = v.slice(0, 5).filter((x) => x === 'N').length
  const out = vetoes
    ? [
        'BLOCKED BY VETO',
        `${vetoes} permanent member(s) voted NO. Even with ${yes} YES votes the substantive resolution fails.`,
        'text-[#E26A72]',
      ]
    : yes >= 9
      ? [
          'RESOLUTION PASSES',
          `${yes} YES votes (9 needed) and no permanent-member NO vote.`,
          'text-gold',
        ]
      : [
          'FAILS — NOT ENOUGH VOTES',
          `Only ${yes} YES votes; 9 are needed. No veto was used: this is an ordinary shortfall.`,
          'text-mute',
        ]
  return (
    <div>
      <p className="text-mute mb-4">
        Click a member to cycle YES → NO → ABSTAIN. A NO from a permanent member is a veto; a NO
        from an elected member is only an ordinary negative vote. A permanent abstention does not
        block.
      </p>
      <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
        {m.map((n, i) => (
          <button
            key={n}
            onClick={() => cyc(i)}
            className={`border p-3 text-xs ${i < 5 ? 'border-gold' : 'border-mute/30'} ${v[i] === 'N' ? 'bg-warn/30' : v[i] === 'Y' ? 'bg-gold/15' : ''}`}
          >
            <span className="block">{n}</span>
            <b className="text-lg">{v[i] === 'Y' ? 'YES' : v[i] === 'N' ? 'NO' : 'ABSTAIN'}</b>
          </button>
        ))}
      </div>
      <Card className="mt-6">
        <p className={`font-serif text-2xl ${out[2]}`}>{out[0]}</p>
        <p className="text-mute">{out[1]}</p>
      </Card>
    </div>
  )
}
