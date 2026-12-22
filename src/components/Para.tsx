import { R } from './R'

export const Para = ({ t, i }: { t: string; i: number }) =>
  /^[A-Z0-9 ,→:'’—\/?.\-–()]+$/.test(t) && t.length < 110 && /[A-Z]{3}/.test(t) ? (
    <R>
      <h3 className="font-serif text-bright tracking-[.12em] text-xl md:text-3xl mt-16 mb-5 border-l-2 border-gold pl-4">
        {t}
      </h3>
    </R>
  ) : (
    <R>
      <p
        className={
          i === 0
            ? 'font-serif text-2xl md:text-4xl leading-snug text-ink mb-10'
            : 'text-mute text-lg leading-8 mb-6'
        }
      >
        {t}
      </p>
    </R>
  )
