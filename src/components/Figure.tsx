import { motion } from 'framer-motion'
import { Plate } from './Plate'
import { Slot, imageSize, imageUrl } from '../data/images'

export function Figure({ slot }: { slot: Slot }) {
  if (slot.plate) return <Plate title={slot.plate.title} text={slot.plate.text} />
  const [w, h] = imageSize(slot.id)
  return (
    <motion.figure
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="m-0 border border-gold/20 bg-black"
    >
      {/* The whole image is always shown: it scales down to fit, and is never cropped. */}
      <img
        src={imageUrl(slot.id)}
        width={w}
        height={h}
        loading="lazy"
        decoding="async"
        alt={`AI-generated illustration: ${slot.caption}`}
        className="mx-auto h-auto max-h-[80vh] w-auto max-w-full"
      />
      <figcaption className="p-3 text-xs text-mute md:px-6">
        <span className="tracking-widest text-bright">AI-GENERATED ILLUSTRATION</span> ·{' '}
        {slot.caption}
      </figcaption>
    </motion.figure>
  )
}
