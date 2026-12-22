import { motion } from 'framer-motion'
import { P5, P5note } from '../data/un'

export const P5Cards = () => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 my-10">
    {P5.map(([n, f]) => (
      <motion.div
        whileHover={{ y: -6 }}
        key={n}
        className="border border-gold/30 bg-steel/40 p-5 text-center"
      >
        <div className="text-6xl">{f}</div>
        <h4 className="font-serif mt-3 text-bright text-xl">{n}</h4>
        <p className="text-xs text-mute mt-2">{P5note[n]}</p>
      </motion.div>
    ))}
  </div>
)
