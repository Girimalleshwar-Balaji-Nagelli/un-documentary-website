import { pos } from '../data/reform'

export const Matrix = () => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm text-left">
      <thead className="text-bright">
        <tr>
          <th className="p-3">Member</th>
          <th className="p-3">Expansion</th>
          <th className="p-3">Candidates</th>
          <th className="p-3">New veto</th>
        </tr>
      </thead>
      <tbody>
        {pos.map((r) => (
          <tr key={r[0]} className="border-t border-gold/20 align-top">
            <td className="p-3 font-serif text-lg">{r[0]}</td>
            <td className="p-3 text-mute">{r[1]}</td>
            <td className="p-3 text-mute">{r[2]}</td>
            <td className="p-3 text-mute">{r[3]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
