import { LABEL, SRC } from '../data/meta'
import { chapters } from '../content'

export const Src = ({ n }: { n: number }) => (
  <div className="mt-14 border-t border-gold/20 pt-4 text-xs text-mute">
    {LABEL[n] && <p className="mb-2 text-bright">{LABEL[n]}</p>}
    {SRC[n] ? (
      <>
        <p className="tracking-widest uppercase mb-1">Sources</p>
        {SRC[n].map(([t, u]) => (
          <a
            key={u}
            href={u}
            target="_blank"
            rel="noreferrer"
            className="block underline hover:text-gold"
          >
            {t}
          </a>
        ))}
      </>
    ) : (
      <p>
        Analytical interpretation by the author, built on the sources cited in earlier chapters.
      </p>
    )}
  </div>
)
