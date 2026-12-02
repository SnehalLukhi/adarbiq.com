import { Check, ShieldCheck, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import CTASection from './CTASection'
import DemoForm from './DemoForm'
import { HexTile } from './Decor'
import { PageHero, SectionHead } from './Section'

const COLS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3' }

function Chips({ label, items }) {
  return (
    <div className="mt-5 border-t border-edge pt-4">
      <h4 className="num text-[11px] uppercase tracking-wider text-ink-600">{label}</h4>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((b) => (
          <li key={b} className="num rounded-sm border border-edge bg-mist px-3 py-1 text-[11px] text-ink-700">{b}</li>
        ))}
      </ul>
    </div>
  )
}

// Shared layout for the three service quote pages: hero with stats, showcase cards, optional framework, form, why us, CTA.
export default function ServiceQuotePage({ hero, showcase, framework, form, why, cta }) {
  return (
    <>
      <PageHero
        eyebrow={hero.badge}
        title={hero.title}
        intro={hero.intro}
        crumbs={hero.crumbs}
        aside={
          <div className="relative pb-3 pr-3">
            <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50" aria-hidden="true" />
            <ul className="card card-flat relative grid gap-4 border-royal bg-white/95 p-5 sm:grid-cols-2">
              {hero.stats.map((s) => (
                <li key={s.label} className="flex items-center gap-3 rounded-sm border border-edge bg-mist px-4 py-3.5">
                  <HexTile icon={s.icon} size={40} />
                  <div>
                    <div className="num text-xl font-semibold text-ink">{s.value}</div>
                    <div className="text-xs leading-snug text-ink-600">{s.label}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead title={showcase.title} intro={showcase.intro} />
          </AnimatedSection>
          <div className={`mt-12 grid gap-5 ${COLS[showcase.cols || 3]}`}>
            {showcase.items.map((it, i) => (
              <AnimatedSection key={it.name} delay={(i % 3) * 0.06}>
                <div className="card card-hover group flex h-full flex-col p-6">
                  <div className="flex items-start gap-4">
                    <HexTile icon={it.icon} size={50} />
                    <div>
                      <h3 className="text-lg font-bold">{it.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-600">{it.description}</p>
                      {it.chip && <span className="num mt-3 inline-block border border-cyan bg-cyan-50 px-3 py-1 text-[11px] font-medium text-royal-800">{it.chip}</span>}
                    </div>
                  </div>
                  <div className="mt-5 border-t border-edge pt-4">
                    <h4 className="num text-[11px] uppercase tracking-wider text-ink-600">{it.featuresLabel}</h4>
                    <ul className="mt-3 space-y-2">
                      {it.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-sm text-ink-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Chips label={it.benefitsLabel} items={it.benefits} />
                  {it.record && (
                    <div className="mt-5 border-t border-edge pt-4">
                      <h4 className="num text-[11px] uppercase tracking-wider text-ink-600">{it.record.label}</h4>
                      <ul className="mt-3 space-y-2">
                        {it.record.items.map((r) => (
                          <li key={r} className="flex gap-2.5 text-sm text-ink-700">
                            <Star className="mt-0.5 h-4 w-4 shrink-0 fill-current text-cyan" /> {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {framework && (
        <section className="band">
          <div className="container-x">
            <AnimatedSection>
              <SectionHead title={framework.title} intro={framework.intro} />
            </AnimatedSection>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {framework.items.map((s, i) => (
                <AnimatedSection key={s.title} delay={i * 0.07}>
                  <div className="card card-hover h-full p-6">
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.description}</p>
                    <ul className="mt-4 space-y-2 border-t border-edge pt-4">
                      {s.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-sm text-ink-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="quote-form" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <AnimatedSection>
            <SectionHead align="center" title={form.title} intro={form.intro} />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="relative mt-10 pb-3 pr-3">
              <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50" aria-hidden="true" />
              <div className="card card-flat relative border-royal p-6 sm:p-8">
                <DemoForm fields={form.fields} submitLabel={form.submitLabel} eventName={form.eventName} mailSubject={form.mailSubject} successTitle="Request checked. Nothing was sent." />
                <p className="mt-5 text-sm text-ink-600">{form.note}</p>
                <p className="mt-4 flex gap-3 rounded-md border border-edge bg-mist p-4 text-xs leading-relaxed text-ink-600">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  This form is a front-end demo: nothing is submitted from this page. After checking your answers you get a prefilled email to send.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="band-rev">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title={why.title} intro={why.intro} />
          </AnimatedSection>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.07}>
                <div className="card card-hover group h-full p-6">
                  <HexTile icon={f.icon} size={52} />
                  <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection heading={cta.title} sub={cta.text} primary={{ to: '#quote-form', label: cta.primaryLabel }} secondary={{ to: cta.secondaryTo || '/contact', label: cta.secondaryLabel }} />
    </>
  )
}
