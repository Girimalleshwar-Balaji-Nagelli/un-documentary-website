import { Card } from './Card'
import { P5 } from '../data/un'
import { Veto } from './Veto'
import { Mission } from './Mission'
import { G4 } from './G4'

export function Reform() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h4 className="font-serif text-2xl text-bright">G4 — a negotiated proposal</h4>
          <p className="mt-2 text-sm text-mute">
            The G4 framework accepts that new permanent members would initially not exercise the
            veto, with the question reviewed after 15 years. This is a negotiating position. It is
            not necessarily an acceptance of lesser status for ever.
          </p>
          <p className="mt-3 text-sm text-bright">
            My interpretation: India and Brazil ultimately seek equal permanent-member rights,
            including the veto.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-2xl text-bright">African Union — Ezulwini Consensus</h4>
          <p className="mt-2 text-sm text-mute">
            While the veto exists, new African permanent members should receive the same rights and
            privileges, including the veto, from the beginning. The AU also opposes the veto in
            principle, and argues that if it were abolished African members would no longer demand
            it.
          </p>
        </Card>
      </div>
      <Card className="border-bright">
        <p className="text-xs tracking-widest text-bright">
          INDIA AT THE UN GENERAL ASSEMBLY · 26 OCTOBER 2026
        </p>
        <p className="mt-2 text-sm text-mute">
          India’s Permanent Representative, Harish Parvathaneni, told the General Assembly’s
          intergovernmental negotiations on Council reform (the cluster debate on the veto) that as
          long as the veto exists, every permanent member of a reformed Council should hold it. A
          new category of long-term members without it, he said, would in effect be “second-class”
          and would leave the P5’s decision-making unchanged.
        </p>
        <p className="mt-3 text-xs text-mute">
          This is a paraphrase of press reports of the speech (PTI). I have not located the official
          transcript, so check the UN or India’s Permanent Mission for the exact wording. It is
          India’s national position, not a joint G4 statement.{' '}
          <a
            className="underline hover:text-gold"
            href="https://theprint.in/world/new-unsc-permanent-members-without-veto-would-be-second-class-india/3082500/"
            target="_blank"
            rel="noreferrer"
          >
            Report (ThePrint/PTI)
          </a>
        </p>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h4 className="font-serif text-xl text-bright">Permanent seat</h4>
          <p className="text-sm text-mute">
            Continuous membership, a standing voice in Council decisions, long-term representation.
          </p>
        </Card>
        <Card className="border-warn">
          <h4 className="font-serif text-xl text-[#E26A72]">Veto power</h4>
          <p className="text-sm text-mute">
            Article 27: the ability to block substantive resolutions. Permanent membership and the
            veto are separate questions.
          </p>
        </Card>
      </div>
    </div>
  )
}
