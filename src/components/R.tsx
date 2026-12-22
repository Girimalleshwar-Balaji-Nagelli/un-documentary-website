import { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const R = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7 }}
  >
    {children}
  </motion.div>
)
