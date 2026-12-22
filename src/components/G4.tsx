import { Card } from './Card'
import { g4 } from '../data/reform'

export const G4 = () => (
  <div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {g4.map(([n, f, t]) => (
        <Card key={n}>
          <div className="text-6xl">{f}</div>
          <h4 className="font-serif text-bright text-2xl mt-2">{n}</h4>
          <p className="text-sm text-mute mt-2">{t}</p>
        </Card>
      ))}
    </div>
    <Card>
      <h4 className="font-serif text-2xl text-bright">🌍 African Union — a separate position</h4>
      <p className="text-mute mt-2">
        54 UN member states, no permanent seat. Ezulwini Consensus and Sirte Declaration: at least
        two permanent and five non-permanent seats, with equal privileges including the veto while
        it exists.
      </p>
    </Card>
  </div>
)
