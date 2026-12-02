import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { DiagonalAccent } from './Decor'

export function SectionHead({ eyebrow, title, intro, align = 'left', className = '', light = false }) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <div className={`eyebrow mb-4 ${light ? '!text-white' : ''}`}>{eyebrow}</div>}
      <h2 className={`text-3xl font-bold leading-tight sm:text-[2.5rem] ${light ? '!text-white' : 'text-ink'}`}>{title}</h2>
      <div className={`rule-spread mt-5 ${center ? 'mx-auto' : ''}`} aria-hidden="true" />
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-royal-100' : 'text-ink-600'}`}>{intro}</p>}
    </div>
  )
}

// Shared page hero for inner pages: blueprint paper, breadcrumb, headline, diagonal accents.
export function PageHero({ eyebrow, title, intro, crumbs = [], children, aside }) {
  const reduce = useReducedMotion()
  const Wrap = reduce ? 'div' : motion.div
  const anim = reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, ease: 'easeOut' } }
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="blueprint blueprint-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <DiagonalAccent className="-right-10 top-0 hidden h-full w-[34%] md:block" />
      <div className="container-x relative pb-20 pt-10 sm:pb-24 sm:pt-14">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="num mb-7 flex flex-wrap items-center gap-1 text-xs text-ink-600">
            <Link to="/" className="hover:text-royal">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-1">
                <ChevronRight className="h-3 w-3 text-cyan-600" />
                {c.to ? <Link to={c.to} className="hover:text-royal">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className={aside ? 'grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]' : ''}>
          <Wrap {...anim} className="max-w-3xl">
            {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
            <h1 className="text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            <div className="rule-spread mt-6" aria-hidden="true" />
            {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">{intro}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </Wrap>
          {aside}
        </div>
      </div>
      <div className="wedge absolute inset-x-0 bottom-0 h-8 bg-mist sm:h-12" aria-hidden="true" />
    </section>
  )
}
