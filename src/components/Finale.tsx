import { useState } from 'react'
import { Btn } from './Btn'
import { P5 } from '../data/un'
import { fins2 } from '../data/reform'
import { Seats } from './Seats'
import { P9 } from './P9'

export function Finale() {
  const [f, setF] = useState('P6')
  return (
    <div className="mt-20">
      <h3 className="font-serif text-3xl md:text-5xl text-bright mb-6">
        Will the future be P5, P6 or P9?
      </h3>
      <div className="flex gap-2 mb-6">
        {Object.keys(fins2).map((k) => (
          <Btn key={k} on={f === k} onClick={() => setF(k)}>
            {k}
          </Btn>
        ))}
      </div>
      <p className="text-mute mb-4">{fins2[f][0]}</p>
      <Seats list={fins2[f][1]} empty={f === 'P6'} />
    </div>
  )
}
