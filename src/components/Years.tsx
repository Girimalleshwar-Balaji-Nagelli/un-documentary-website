import { motion } from 'framer-motion'
import { yrs } from '../data/reform'

export const Years = () => (
  <div className="mb-20">
    <p className="text-center text-[#E26A72] text-xs tracking-widest mb-6">
      HYPOTHETICAL TIMELINE — MY PERSONAL PREDICTION
    </p>
    <div className="relative grid grid-cols-5 gap-1">
      <motion.div
        className="absolute top-8 left-0 h-px bg-bright"
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 4 }}
      />
      {yrs.map((y, i) => (
        <motion.div
          key={y[0]}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.7, duration: 1 }}
          className="pt-14 text-center"
        >
          <p className={`font-serif text-2xl md:text-6xl ${i === 4 ? 'text-bright' : 'text-ink'}`}>
            {y[0]}
          </p>
          <p className="text-[10px] md:text-sm text-gold mt-2">{y[1]}</p>
          <p className="text-[10px] md:text-xs text-mute">{y[2]}</p>
        </motion.div>
      ))}
    </div>
  </div>
)
