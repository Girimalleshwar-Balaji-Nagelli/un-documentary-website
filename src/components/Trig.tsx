import { R } from './R'
import { Card } from './Card'
import { trig } from '../data/reform'

export const Trig = () => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
    {trig.map((t, i) => (
      <R key={t}>
        <Card>
          <p className="text-bright font-serif text-2xl">{i + 1}</p>
          <p className="text-sm">{t}</p>
        </Card>
      </R>
    ))}
  </div>
)
