import { site } from "@/content/site"

const items = [
  site.status.availability,
  site.status.location,
  site.status.clients,
]

export function StatusStrip() {
  return (
    <div className="border-y border-line">
      <div className="container-content flex flex-wrap items-center gap-x-3 gap-y-2 py-4 font-mono text-mono text-fg-3 uppercase">
        <span
          aria-hidden="true"
          className="pulse-dot text-[0.5rem] leading-none text-live"
        >
          ●
        </span>
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-3">
            {item}
            {i < items.length - 1 && (
              <span aria-hidden="true" className="text-line">
                ·
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
