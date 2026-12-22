import { Card } from './Card'

export const Ba = () => (
  <div className="grid md:grid-cols-2 gap-6">
    <Card>
      <p className="text-bright tracking-widest text-xs">BEFORE · 1945</p>
      <p className="font-serif text-3xl mt-2">11 members</p>
      <p className="text-mute text-sm">
        5 permanent + 6 elected. Japan and Germany are “enemy states” under Articles 53 and 107.
      </p>
    </Card>
    <Card className="border-bright">
      <p className="text-bright tracking-widest text-xs">AFTER · 1965 →</p>
      <p className="font-serif text-3xl mt-2">15 members</p>
      <p className="text-mute text-sm">
        5 permanent + 10 elected. Japan joined in 1956, the two Germanys in 1973. Permanent
        membership never changed.
      </p>
    </Card>
  </div>
)
