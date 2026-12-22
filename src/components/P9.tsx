import { useState } from 'react'
import { Tag } from './Tag'
import { Btn } from './Btn'
import { Card } from './Card'
import { P5 } from '../data/un'
import { p9 } from '../data/reform'
import { Seats } from './Seats'
import { G4 } from './G4'

export function P9() {
  const [mode, setMode] = useState('P5')
  return (
    <div className="space-y-6">
      <Tag c="border-warn text-[#E26A72]">
        My personal P9 hypothesis — not an official UN proposal
      </Tag>
      <div className="flex gap-2">
        <Btn on={mode === 'P5'} onClick={() => setMode('P5')}>
          P5 today
        </Btn>
        <Btn on={mode === 'P9'} onClick={() => setMode('P9')}>
          Hypothetical P9
        </Btn>
      </div>
      <Seats list={mode === 'P5' ? P5 : p9} />
      <p className="text-sm text-mute">
        P9 = the existing P5 + India + Brazil + two African representatives, all with the veto in
        this thought experiment. Germany and Japan are not part of it.
      </p>
      <Card>
        <h4 className="font-serif text-2xl text-bright">Why not simply the G4 plus Africa?</h4>
        <p className="mt-2 text-sm text-mute">
          This is my analysis. Among the candidates, India, Brazil and African representation have
          faced less explicit or strong public opposition from individual P5 members than Germany
          and Japan. Russia and China have expressed strong opposition to Japan’s permanent
          membership, and Germany also faces significant geopolitical resistance. I therefore built
          the model around the candidates I consider more politically plausible, rather than adding
          the whole G4. It is a hypothesis, not an agreement or a guaranteed outcome.
        </p>
      </Card>
      <Card>
        <h4 className="font-serif text-2xl text-bright">Support, opposition and Charter reform</h4>
        <p className="mt-2 text-sm text-mute">
          Public support or opposition from a P5 member is diplomacy. Actual reform needs an Article
          108 amendment: a two-thirds General Assembly vote, then ratification by two-thirds of
          member states including all five permanent members. A single P5 refusal is enough to stop
          it.
        </p>
      </Card>
    </div>
  )
}
