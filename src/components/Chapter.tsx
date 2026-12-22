import { useRef, ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { R } from './R'
import { Src } from './Src'
import { Para } from './Para'
import { Figure } from './Figure'
import { CHAPTER_IMAGES } from '../data/images'

type ChapterData = { n: number; title: string; body: string[] }

export function Chapter({ c, children }: { c: ChapterData; children?: ReactNode }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-120, 120])
  const [lead, ...gallery] = CHAPTER_IMAGES[c.n] ?? []
  const background = c.n === 11 ? 'bg-black' : c.n % 2 ? 'bg-navy' : 'bg-deep'

  return (
    <section id={`ch${c.n}`} data-ch={c.n} ref={ref} className={background}>
      <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden border-t border-gold/20 px-6 text-center">
        <motion.span
          aria-hidden
          style={{ y }}
          className="absolute select-none font-serif text-[45vw] leading-none text-gold/[.06]"
        >
          {String(c.n).padStart(2, '0')}
        </motion.span>
        <R className="relative">
          <p className="text-xs tracking-[.5em] text-bright">CHAPTER {c.n} OF 11</p>
          <h2 className="mt-5 max-w-5xl font-serif text-4xl leading-tight md:text-7xl">
            {c.title}
          </h2>
          <div className="mx-auto mt-8 h-px w-24 bg-gold" />
        </R>
      </div>

      {lead && (
        <div className="mx-auto max-w-6xl px-4">
          <Figure slot={lead} />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-6 py-16">
        {c.body.map((text, i) => (
          <Para key={i} t={text} i={i} />
        ))}
      </div>

      {gallery.length > 0 && (
        <div className="mx-auto grid max-w-6xl items-start gap-4 px-4 pb-12 md:grid-cols-2">
          {gallery.map((slot) => (
            <Figure key={slot.id} slot={slot} />
          ))}
        </div>
      )}

      <div className="mx-auto max-w-6xl px-6 pb-24">
        {children}
        <Src n={c.n} />
      </div>
    </section>
  )
}
