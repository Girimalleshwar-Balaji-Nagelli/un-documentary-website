import { motion } from 'framer-motion'

export const Seats = ({ list, empty }: { list: string[][]; empty?: boolean }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
    {list.map(([n, f], i) => (
      <motion.div
        key={n}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`border p-4 text-center ${i > 4 ? 'border-gold bg-gold/10' : 'border-gold/30'}`}
      >
        <div className="text-4xl">{f}</div>
        <p className="text-sm mt-2">{n}</p>
      </motion.div>
    ))}
    {empty && (
      <div className="border-2 border-dashed border-gold/60 p-4 text-center animate-pulse">
        <div className="text-4xl">?</div>
        <p className="text-sm mt-2 text-gold">Sixth permanent seat — undecided</p>
      </div>
    )}
  </div>
)
