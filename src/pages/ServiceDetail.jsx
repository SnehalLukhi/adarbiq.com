import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import { HexTile } from '../components/Decor'
import { PageHero, SectionHead } from '../components/Section'
import { CARD_ICONS, SERVICES } from '../data/siteContent'
import NotFound from './NotFound'
import { track } from '../utils/tracking'

const COLS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) return <NotFound />

  const Icon = service.icon
  const anchor = (i) => `sec-${i}`

  return (
    <>
      <PageHero
        eyebrow={service.badge}
        title={service.heroTitle}
        intro={service.heroIntro}
        crumbs={[{ label: 'Services', to: '/service' }, { label: service.name }]}
        aside={
          <div className="relative pb-3 pr-3">
            <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50" aria-hidden="true" />
            <div className="card card-flat relative border-royal bg-white/95 p-6">
              <div className="flex items-center gap-4">
                <HexTile icon={Icon} size={52} />
                <div className="font-display text-lg font-bold text-ink">{service.name}</div>
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {service.blocks.map((b, i) => (
                  <li key={b.heading}>
                    <a href={`#${anchor(i)}`} className="group flex items-center gap-2.5 rounded-sm border border-edge bg-mist px-3 py-2.5 text-xs text-ink-700 transition hover:border-royal hover:text-royal">
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-cyan" /> {b.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        }
      >
        <Link to={service.quotePath} onClick={() => track('cta_click', { location: `service_${service.slug}_hero` })} className="btn btn-primary">
          {service.quoteLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="container-x max-w-4xl">
          <AnimatedSection>
            <div className="space-y-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              {service.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <Link to={service.quotePath} onClick={() => track('cta_click', { location: `service_${service.slug}_intro` })} className="btn btn-primary mt-8">
              {service.quoteLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {service.blocks.map((b, i) => (
        <section key={b.heading} id={anchor(i)} className={`scroll-mt-28 ${i % 2 === 0 ? 'band' : 'bg-white py-16 sm:py-20'}`}>
          <div className="container-x">
            <AnimatedSection>
              <SectionHead title={b.heading} intro={b.intro} />
            </AnimatedSection>
            <div className={`mt-12 grid gap-5 ${COLS[b.cols || 3]}`}>
              {b.cards.map((c, ci) => {
                const CardIcon = c.icon ? CARD_ICONS[c.icon] : null
                return (
                  <AnimatedSection key={c.title} delay={(ci % 3) * 0.06}>
                    <div className="card card-hover group h-full p-6">
                      {CardIcon && <HexTile icon={CardIcon} size={48} />}
                      <h3 className={`text-lg font-bold ${CardIcon ? 'mt-5' : 'flex items-center gap-2.5'}`}>
                        {!CardIcon && <span className="h-2 w-2 shrink-0 rotate-45 bg-cyan" aria-hidden="true" />}
                        {c.title}
                      </h3>
                      {c.desc && <p className="mt-2 text-sm leading-relaxed text-ink-600">{c.desc}</p>}
                      {c.bullets && (
                        <ul className={`space-y-2 ${c.desc || CardIcon ? 'mt-4 border-t border-edge pt-4' : 'mt-4'}`}>
                          {c.bullets.map((bl) => (
                            <li key={bl} className="flex gap-2.5 text-sm text-ink-700">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" /> {bl}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>
        </section>
      ))}

      {service.cta ? (
        <CTASection
          heading={service.cta.title}
          sub={service.cta.text}
          primary={{ to: service.quotePath, label: service.quoteLabel }}
          onPrimaryClick={() => track('cta_click', { location: `service_${service.slug}_bottom_cta` })}
        />
      ) : (
        <CTASection primary={{ to: service.quotePath, label: service.quoteLabel }} />
      )}
    </>
  )
}
