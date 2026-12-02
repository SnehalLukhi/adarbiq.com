import { Link } from 'react-router-dom'
import { ArrowRight, Award, Check, Clock, MessageCircle, Shield, TrendingUp, Users } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import { HexTile } from '../components/Decor'
import ProcessRail from '../components/ProcessRail'
import { PageHero, SectionHead } from '../components/Section'
import { PROCESS_SERVICES, SERVICES_PAGE } from '../data/siteContent'
import { track } from '../utils/tracking'

const STATS = [
  { icon: Award, n: '5+', l: 'Years of Experience' },
  { icon: TrendingUp, n: '500+', l: 'Campaigns Managed' },
  { icon: Users, n: '150+', l: 'Happy Clients' },
]

const PERKS = [
  { icon: Clock, title: 'Fast Results', desc: 'Measurable improvements within 30 days' },
  { icon: MessageCircle, title: '24/7 Support', desc: 'Dedicated support team always available' },
  { icon: Shield, title: 'Data Security', desc: 'GDPR compliant and secure data handling' },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Complete Digital Marketing Solutions"
        title="Our Services"
        intro="Comprehensive digital marketing and monetization services designed to accelerate your growth and maximize your revenue potential."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead title="Complete Growth Engine" intro="From traffic acquisition to revenue optimization — we provide the complete digital marketing and monetization system that scales your business." />
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="mt-8">
            <AdBanner title="Sponsored" to="/offer" onClick={() => track('ad_click', { location: 'services_top_ad' })} />
          </AnimatedSection>
          <div className="mt-10 space-y-8">
            {SERVICES_PAGE.map((s, i) => {
              const Icon = s.icon
              return (
                <AnimatedSection key={s.title} x={i % 2 ? 24 : -24}>
                  <article className="card group grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
                    <div className="relative">
                      <div className="flex items-center gap-4">
                        <HexTile icon={Icon} size={56} />
                        <div className="h-1.5 w-20 -skew-x-[32deg] bg-cyan" aria-hidden="true" />
                      </div>
                      <h2 className="mt-5 text-2xl font-bold sm:text-3xl">{s.title}</h2>
                      <p className="mt-3 text-base leading-relaxed text-ink-600">{s.description}</p>
                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <span className="num inline-block border border-cyan bg-cyan-50 px-3 py-1.5 text-xs font-medium text-royal-800">{s.price}</span>
                        {s.link ? (
                          <Link to={s.link} className="btn btn-primary">
                            Learn More <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <Link to="/quote" className="btn btn-ghost">
                            Get Quote <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                    <div className="border-edge lg:border-l lg:pl-8">
                      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                        {s.features.map((f) => (
                          <li key={f} className="flex gap-2.5 text-sm text-ink-700">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Our Proven Process" intro="A systematic approach to digital marketing success that has generated millions in revenue for our clients." />
          </AnimatedSection>
          <div className="mt-14">
            <ProcessRail steps={PROCESS_SERVICES} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Why Choose Adarbiq?" intro="Clear KPIs, transparent reporting, and growth experiments that compound your success." />
          </AnimatedSection>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <AnimatedSection key={s.l} delay={i * 0.08}>
                <div className="card flex h-full flex-col items-center p-6 text-center">
                  <HexTile icon={s.icon} size={52} />
                  <div className="num mt-4 text-3xl font-semibold text-royal">{s.n}</div>
                  <div className="mt-1 text-sm text-ink-600">{s.l}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {PERKS.map((p, i) => (
              <AnimatedSection key={p.title} delay={0.1 + i * 0.08}>
                <div className="card card-hover group h-full p-6">
                  <HexTile icon={p.icon} size={48} />
                  <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready to Scale Your Revenue?"
        sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
        primary={{ to: '/contact', label: 'Get Free Growth Audit' }}
        secondary={{ to: '/quote', label: 'Get Custom Quote' }}
        onPrimaryClick={() => track('cta_click', { location: 'services_bottom_cta' })}
      />
    </>
  )
}
