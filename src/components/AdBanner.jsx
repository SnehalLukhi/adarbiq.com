import { Link } from 'react-router-dom'
import { ExternalLink, Sparkle } from 'lucide-react'

// Compact sponsored/partner strip: label, ad-slot caption and a link.
const AdBanner = ({ title = 'Sponsored', to = '/offer', label = 'Learn More', onClick, className = '' }) => (
  <div className={`card card-flat flex flex-wrap items-center justify-between gap-4 border-dashed border-royal-300 bg-white px-5 py-4 ${className}`}>
    <div>
      <div className="num flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-royal">
        <Sparkle className="h-3 w-3 text-cyan" /> {title}
      </div>
      <div className="mt-1 text-sm text-ink-600">Ad space — 300x250</div>
    </div>
    <Link to={to} onClick={onClick} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
      {label}
      <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  </div>
)

export default AdBanner
