import { Disclaimer } from './components/Disclaimer'
import { Reform } from './components/Reform'
import { useState, useEffect, ReactNode } from 'react'
import { motion, MotionConfig, useScroll } from 'framer-motion'
import { R } from './components/R'
import { P5 } from './data/un'
import { Veto } from './components/Veto'
import { Amend } from './components/Amend'
import { Para } from './components/Para'
import { Timeline } from './components/Timeline'
import { Organs } from './components/Organs'
import { P5Cards } from './components/P5Cards'
import { Ba } from './components/Ba'
import { Mission } from './components/Mission'
import { G4 } from './components/G4'
import { Matrix } from './components/Matrix'
import { Trig } from './components/Trig'
import { Climax } from './components/Climax'
import { Years } from './components/Years'
import { Profiles } from './components/Profiles'
import { P9 } from './components/P9'
import { Chapter } from './components/Chapter'
import { chapters, opening } from './content'

const W: Record<number, ReactNode> = {
  1: <Timeline />,
  2: (
    <>
      <Organs />
      <P5Cards />
      <h3 className="font-serif text-3xl text-bright mb-4">Veto simulator</h3>
      <Veto />
    </>
  ),
  3: <Ba />,
  4: <Mission />,
  5: <G4 />,
  6: <Reform />,
  7: (
    <>
      <Profiles />
      <Matrix />
    </>
  ),
  8: <Amend />,
  9: <P9 />,
  10: <Trig />,
  11: (
    <>
      <Years />
      <Climax />
    </>
  ),
}

const dots = Array.from({ length: 80 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453,
    b = Math.sin(i * 78.233) * 12345.6789
  return [(a - Math.floor(a)) * 100, (b - Math.floor(b)) * 100]
})

export default function App() {
  const [act, setAct] = useState(0),
    [menu, setMenu] = useState(false)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const f = () => {
      let a = 0
      document.querySelectorAll('[data-ch]').forEach((e) => {
        if (e.getBoundingClientRect().top < innerHeight / 2) a = +(e.getAttribute('data-ch') || 0)
      })
      setAct(a)
    }
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const L = (d: number, t: string, c = '') => (
    <motion.p
      className={c}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: d, duration: 1.2 }}
    >
      {t}
    </motion.p>
  )
  return (
    <MotionConfig reducedMotion="user">
      <div>
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 inset-x-0 h-0.5 bg-bright origin-left z-[60]"
        />
        <nav className="fixed top-0 inset-x-0 z-50 bg-navy/85 backdrop-blur border-b border-gold/20 mt-0.5">
          <div className="mx-auto max-w-6xl flex items-center justify-between px-6 h-12">
            <a href="#top" className="font-serif text-bright tracking-widest">
              UN · P5 · 2031
            </a>
            <button
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
              className="text-sm text-gold"
            >
              {act ? `Chapter ${act} / 11` : 'Chapters'} ☰
            </button>
          </div>
          {menu && (
            <div className="mx-auto max-w-6xl px-6 pb-4 grid sm:grid-cols-2 gap-1 text-sm text-mute">
              {chapters.map((c) => (
                <a
                  key={c.n}
                  href={`#ch${c.n}`}
                  onClick={() => setMenu(false)}
                  className={act === c.n ? 'text-bright' : 'hover:text-gold'}
                >
                  {c.n}. {c.title.replace(/ My Personal.*/, '')}
                </a>
              ))}
            </div>
          )}
        </nav>
        <div className="fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-2">
          {chapters.map((c) => (
            <a
              key={c.n}
              href={`#ch${c.n}`}
              aria-label={`Chapter ${c.n}`}
              title={c.title}
              className={`block w-2.5 h-2.5 rounded-full border border-gold ${act === c.n ? 'bg-bright' : ''}`}
            />
          ))}
        </div>
        <header
          id="top"
          className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden bg-black"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 4, delay: 0.4 }}
            className="absolute w-[85vmin] h-[85vmin] rounded-full overflow-hidden"
            style={{
              background: 'radial-gradient(circle at 35% 30%,#1c4c80,#0A1930 55%,#050B16 85%)',
              boxShadow: '0 0 80px rgba(60,120,200,.25)',
            }}
          >
            {dots.map((d, i) => (
              <motion.span
                key={i}
                className="absolute w-1 h-1 rounded-full bg-bright"
                style={{ left: `${d[0]}%`, top: `${d[1]}%` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.5] }}
                transition={{ delay: 2 + i * 0.04, duration: 2 }}
              />
            ))}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
          <div className="relative">
            {L(1.5, '🇺🇳  ·  ' + P5.map((p) => p[1]).join(' '), 'text-3xl mb-6')}
            <h1 className="font-serif tracking-wide">
              {L(2.5, 'THE UNITED NATIONS', 'text-4xl md:text-7xl')}
              {L(3.8, 'THE POWER OF THE P5', 'text-3xl md:text-5xl text-bright mt-3')}
              {L(
                5,
                'WHO CONTROLS THE FUTURE OF GLOBAL GOVERNANCE?',
                'text-lg md:text-2xl mt-3 text-ink',
              )}
            </h1>
            {L(
              6.2,
              'FROM 1945 TO THE BUTTERFLY EFFECT → 2031 WINDOW.',
              'mt-8 text-mute tracking-[.25em] text-xs md:text-sm',
            )}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 7.2, duration: 1 }}
              className="mt-10 flex gap-4 justify-center flex-wrap"
            >
              <a href="#prologue" className="bg-gold text-navy px-6 py-3 font-semibold">
                Explore the Documentary
              </a>
              <a href="#ch11" className="border border-gold text-bright px-6 py-3">
                Jump to the 2031 Prediction
              </a>
            </motion.div>
          </div>
        </header>
        <section id="prologue" className="bg-navy px-6 py-24">
          <div className="mx-auto max-w-3xl">
            <R>
              <p className="text-bright tracking-[.4em] text-xs mb-6">PROLOGUE</p>
            </R>
            {opening.map((t, i) => (
              <Para key={i} t={t} i={i} />
            ))}
            <div className="flex flex-wrap gap-2 text-xs mt-10">
              {[
                'Established history',
                'Official positions',
                'Analytical interpretation',
                'My P9 hypothesis',
                'My 2031 prediction',
              ].map((l) => (
                <span key={l} className="border border-gold/40 px-3 py-1 text-mute">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </section>
        {chapters.map((c) => (
          <Chapter key={c.n} c={c}>
            {W[c.n]}
          </Chapter>
        ))}
        <Disclaimer />
      </div>
    </MotionConfig>
  )
}
