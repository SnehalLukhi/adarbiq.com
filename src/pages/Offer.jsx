import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import Faq from '../components/Faq'
import { PageHero, SectionHead } from '../components/Section'
import { track } from '../utils/tracking'

const BULLETS = [
  'Audit of current acquisition and analytics (GA4/GTM)',
  'Paid media plan with creative angles and budgets',
  'SEO roadmap: technical fixes, topical map, content briefs',
  'CRO experiments prioritized by projected uplift',
  'Affiliate monetisation setup and partner sourcing',
  'Measurement framework with KPIs and reporting cadence',
]

const TIERS = [
  { name: 'Starter', price: '$1,499/mo', items: ['Account setup', '3 experiments/mo', 'Monthly reporting'] },
  { name: 'Growth', price: '$3,999/mo', items: ['Multi-channel ads', '6 experiments/mo', 'Weekly reporting'], featured: true },
  { name: 'Scale', price: 'Custom', items: ['7-figure budgets', 'Advanced attribution', 'Dedicated squad'] },
]

const FAQ = [
  { q: 'How fast can we see results?', a: 'Quick wins typically appear within 2–4 weeks via CRO and creative testing, while SEO compounds over 8–12 weeks.' },
  { q: 'Do you work with existing teams?', a: 'Yes. We can act as your full growth squad or embed with your marketing and engineering teams.' },
  { q: 'How do you measure success?', a: 'We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting.' },
]

export default function Offer() {
  return (
    <>
      <PageHero
        eyebrow="Partner Offer"
        title="Growth & Monetisation Blueprint"
        intro="A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates."
        crumbs={[{ label: 'Blueprint' }]}
      />

      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="container-x max-w-4xl">
          <AnimatedSection>
            <SectionHead title="What you get" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {BULLETS.map((b) => (
                <li key={b} className="card card-flat flex gap-3 p-4 text-sm text-ink-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 rotate-45 items-center justify-center border border-royal bg-white text-royal">
                    <Check className="h-3 w-3 -rotate-45" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <Link to="/contact" onClick={() => track('cta_click', { location: 'offer_top_cta' })} className="btn btn-primary mt-8">
              Get Your Blueprint <ArrowRight className="h-4 w-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="band">
        <div className="container-x">
          <SectionHead title="Plans" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TIERS.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.07}>
                <div className={`card flex h-full flex-col p-6 sm:p-7 ${t.featured ? 'border-2 border-royal shadow-lift lg:-translate-y-3' : ''}`}>
                  {t.featured && <span className="num mb-3 w-fit bg-royal px-3 py-1 text-[11px] font-medium text-white">Most Popular</span>}
                  <h3 className="text-xl font-bold">{t.name}</h3>
                  <div className="num mt-2 text-3xl font-semibold text-royal">{t.price}</div>
                  <ul className="mt-5 space-y-2.5 border-t border-edge pt-5">
                    {t.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-sm text-ink-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{it}</li>
                    ))}
                  </ul>
                  <Link to="/contact" onClick={() => track('cta_click', { location: `offer_tier_${t.name}` })} className={`btn mt-auto ${t.featured ? 'btn-primary' : 'btn-ghost'} !mt-6`}>
                    Choose {t.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHead title="FAQ" />
          <div className="mt-10">
            <Faq items={FAQ} />
          </div>
        </div>
      </section>
    </>
  )
}
