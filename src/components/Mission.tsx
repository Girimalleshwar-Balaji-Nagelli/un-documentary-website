import { Card } from './Card'

export const Mission = () => (
  <div className="grid md:grid-cols-2 gap-4">
    <Card>
      <h4 className="text-bright font-serif text-xl">Achievements</h4>
      <p className="text-mute text-sm">
        Diplomacy · peacekeeping · humanitarian assistance · public health · development · human
        rights.
      </p>
    </Card>
    <Card className="border-warn">
      <h4 className="text-[#E26A72] font-serif text-xl">Limitations and crises</h4>
      <p className="text-mute text-sm">
        Rwanda 1994 · Srebrenica 1995 · Syria · Ukraine 2022 · Israel-Palestine.
      </p>
    </Card>
  </div>
)
