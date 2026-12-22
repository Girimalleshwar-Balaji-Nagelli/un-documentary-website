import { useState } from 'react'
import { Btn } from './Btn'
import { Card } from './Card'
import { organs } from '../data/un'

export const Organs = () => {
  const [i, setI] = useState(1)
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-4">
        {organs.map((o, k) => (
          <Btn key={o[0]} on={k === i} onClick={() => setI(k)}>
            {o[0]}
          </Btn>
        ))}
      </div>
      <Card>
        <h4 className="font-serif text-2xl text-bright">{organs[i][0]}</h4>
        <p className="text-mute">{organs[i][1]}</p>
      </Card>
    </div>
  )
}
