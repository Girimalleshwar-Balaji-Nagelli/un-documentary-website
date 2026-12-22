import { Figure } from './Figure'
import { COUNTRY_IMAGES } from '../data/images'

export function Profiles() {
  return (
    <div className="mb-12 grid items-start gap-4 md:grid-cols-2">
      {COUNTRY_IMAGES.map((slot) => (
        <Figure key={slot.id} slot={slot} />
      ))}
    </div>
  )
}
