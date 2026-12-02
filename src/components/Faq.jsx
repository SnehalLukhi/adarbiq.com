import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

// Two-column boxed accordion. One item open at a time.
export default function Faq({ items, defaultOpen = 0, columns = 2 }) {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()
  return (
    <div className={`grid items-start gap-4 ${columns === 2 ? 'md:grid-cols-2' : ''}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`card card-flat overflow-hidden transition-colors ${isOpen ? 'border-royal shadow-lift' : ''}`}>
            <h3>
              <button
                type="button"
                id={`${base}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[15px] font-semibold text-ink transition hover:bg-mist/70 sm:text-base"
              >
                <span>{item.q}</span>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border transition-colors ${isOpen ? 'border-royal bg-royal text-white' : 'border-edge bg-white text-royal'}`}>
                  <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                </span>
              </button>
            </h3>
            <div id={`${base}-p-${i}`} role="region" aria-labelledby={`${base}-h-${i}`} data-open={isOpen} className="acc-panel">
              <div>
                <p className="border-t border-edge px-5 py-4 text-sm leading-relaxed text-ink-600 sm:text-[15px]">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
