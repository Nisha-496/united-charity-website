import { Building2 } from 'lucide-react'
import { offices } from '../../data/contact'

/**
 * Embedded map of the head office plus a list of regional offices.
 * Uses OpenStreetMap so no API key is needed.
 */
function OfficesMap() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-card border border-line">
        <iframe
          title="Map showing the United head office in Connaught Place, New Delhi"
          src="https://www.openstreetmap.org/export/embed.html?bbox=77.2070%2C28.6255%2C77.2265%2C28.6375&layer=mapnik&marker=28.6315%2C77.2167"
          loading="lazy"
          className="absolute inset-0 h-full w-full grayscale transition-[filter] duration-700 hover:grayscale-0"
        />
      </div>

      <ul className="grid grid-cols-2 gap-3">
        {offices.map((office) => (
          <li
            key={office.city}
            className="rounded-2xl bg-mint-100 p-4 transition-colors duration-300 hover:bg-mint-200"
          >
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <Building2 className="h-4 w-4 text-forest-700" /> {office.city}
            </p>
            <p className="mt-1 text-xs font-medium text-forest-700">{office.role}</p>
            <p className="mt-0.5 text-xs text-muted">{office.address}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default OfficesMap
