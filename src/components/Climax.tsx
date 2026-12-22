import { motion } from 'framer-motion'
import { R } from './R'
import { P5 } from '../data/un'
import { chain } from '../data/reform'
import { Finale } from './Finale'

export function Climax() {
  const dots = [
    [60, 30],
    [140, 50],
    [190, 110],
    [150, 170],
    [70, 160],
    [30, 100],
    [110, 20],
    [100, 185],
  ]
  return (
    <div>
      <div className="text-center">
        <svg viewBox="0 0 220 220" className="mx-auto w-64">
          <circle cx="110" cy="110" r="100" fill="#050B16" stroke="#C9A45C" strokeOpacity=".3" />
          {dots.map((d, i) => (
            <motion.line
              key={i}
              x1="110"
              y1="110"
              x2={d[0]}
              y2={d[1]}
              stroke="#E7C77B"
              strokeWidth=".8"
              initial={{ pathLength: 0 } as any}
              whileInView={{ pathLength: 1 } as any}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: i * 0.25 }}
            />
          ))}
          {dots.map((d, i) => (
            <circle key={i} cx={d[0]} cy={d[1]} r="2" fill="#E7C77B" />
          ))}
          <circle cx="110" cy="110" r="4" fill="#E7C77B" />
        </svg>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="text-5xl -mt-6"
        >
          🦋
        </motion.div>
      </div>
      <h3 className="font-serif text-bright text-2xl mt-12 mb-4">
        Stage 1 — Trigger window: Q1 2027 → Q2 2027
      </h3>
      <div className="h-2 bg-steel mb-10">
        <motion.div
          className="h-2 bg-bright"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 3 }}
        />
      </div>
      <h3 className="font-serif text-bright text-2xl mb-4">
        Stage 2 — 2027 to 2030: a hypothetical pathway, not a guaranteed sequence
      </h3>
      <div className="grid md:grid-cols-5 gap-2 mb-16">
        {chain.map((c, i) => (
          <R key={c}>
            <div className="border border-gold/40 p-3 text-center text-sm h-full">
              {i + 1}. {c}
            </div>
          </R>
        ))}
      </div>
      <h3 className="font-serif text-bright text-2xl mb-6 text-center">
        Stage 3 — the 2031 window: P5 → P6
      </h3>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-3xl mx-auto">
        {P5.map(([n, f]) => (
          <div key={n} className="border border-gold/40 p-4 text-center text-4xl" title={n}>
            {f}
          </div>
        ))}
        <motion.div
          className="border-2 border-dashed border-gold/60 p-4 text-center text-4xl"
          initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
          whileInView={{
            backgroundColor: 'rgba(231,199,123,.3)',
            borderColor: '#E7C77B',
            boxShadow: '0 0 60px rgba(231,199,123,.45)',
          }}
          viewport={{ once: true }}
          transition={{ duration: 3, delay: 1.5 }}
        >
          ?
        </motion.div>
      </div>
      <motion.p
        className="text-center font-serif text-xl md:text-3xl tracking-widest text-bright mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 3.5, duration: 1.5 }}
      >
        ONE NEW PERMANENT MEMBER. EQUAL STATUS. EQUAL VETO.
      </motion.p>
      <motion.p
        className="text-center font-serif text-2xl md:text-4xl mt-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 5, duration: 1.5 }}
      >
        2031 — A POSSIBILITY, NOT A PROMISE.
      </motion.p>
      <Finale />
    </div>
  )
}
