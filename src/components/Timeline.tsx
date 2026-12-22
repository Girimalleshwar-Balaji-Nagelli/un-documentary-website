import { useState } from 'react'
import { Btn } from './Btn'
import { Card } from './Card'
import { tl } from '../data/un'

export const Timeline = () => {
  const [i, setI] = useState(0)
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {tl.map((e, k) => (
          <Btn key={e[0]} on={k === i} onClick={() => setI(k)}>
            {e[0]}
          </Btn>
        ))}
      </div>
      <Card>
        <h4 className="font-serif text-2xl text-bright">{tl[i][1]}</h4>
        <p className="text-mute">{tl[i][2]}</p>
      </Card>
    </div>
  )
}
