import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { DiagonalAccent } from '../components/Decor'
import { SERVICES } from '../data/siteContent'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="blueprint blueprint-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <DiagonalAccent className="-right-10 top-0 hidden h-full w-[34%] md:block" />
      <div className="container-x relative py-20 text-center sm:py-28">
        <h1 className="text-5xl font-bold text-ink sm:text-6xl"><span className="hl">404 Page Not Found</span></h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <Link to="/contact" className="btn btn-ghost">Contact Us</Link>
        </div>
        <ul className="mx-auto mt-12 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link to={`/service/${s.slug}`} className="card card-hover block px-4 py-3 text-sm">
                <span className="font-semibold">{s.name}</span>
                <span className="mt-0.5 block text-xs text-ink-600">{s.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
