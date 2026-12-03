import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import AnalyticsWindow from '../components/AnalyticsWindow'
import ChannelExplorer from '../components/ChannelExplorer'
import AnimatedSection from '../components/AnimatedSection'
import AdBanner from '../components/AdBanner'
import ProcessRail from '../components/ProcessRail'
import CTASection from '../components/CTASection'
import Testimonials from '../components/Testimonials'
import { DiagonalAccent, HexTile } from '../components/Decor'
import { SectionHead } from '../components/Section'
import { HOME_SERVICES, HOME_STATS, HOME_TESTIMONIALS, PROCESS_HOME, REVENUE_ENGINE, TRUST, WHY_HOME } from '../data/siteContent'
import { track } from '../utils/tracking'

const heroLine = (reduce, i) =>
  reduce
    ? {}
    : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 0.8, 0.3, 1] } }

export default function Home() {
  const reduce = useReducedMotion()
  const [svc, setSvc] = useState(0)
  const active = HOME_SERVICES[svc]
  const ActiveIcon = active.icon

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="blueprint blueprint-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        <DiagonalAccent className="-right-16 top-0 hidden h-[70%] w-[46%] lg:block" />
        <div className="container-x relative pb-20 pt-12 sm:pb-24 sm:pt-16">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
            <div className="lg:pt-6">
              <motion.div {...heroLine(reduce, 0)} className="eyebrow mb-6">Digital Marketing &amp; Revenue Growth Experts</motion.div>
              <h1 className="text-[2.6rem] font-bold leading-[1.04] text-ink sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
                <motion.span {...heroLine(reduce, 1)} className="block">Scale <span className="hl">Revenue</span></motion.span>
                <motion.span {...heroLine(reduce, 2)} className="block">With Performance Marketing</motion.span>
              </h1>
              <motion.p {...heroLine(reduce, 3)} className="mt-7 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
                Search Arbitrage, Social Media, Digital Marketing and Monetisation — executed by experts, measured daily, and optimized for ROAS, CPA and LTV.
              </motion.p>
              <motion.div {...heroLine(reduce, 4)} className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" onClick={() => track('cta_click', { location: 'home_hero_primary' })} className="btn btn-primary">
                  Get Free Growth Audit <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/service" className="btn btn-ghost">
                  Explore Services
                </Link>
              </motion.div>

              <motion.ul {...heroLine(reduce, 5)} className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-edge pt-6 sm:grid-cols-4">
                {HOME_STATS.map((s) => (
                  <li key={s.label}>
                    <span className="num block text-2xl font-semibold text-royal sm:text-[1.7rem]">{s.number}</span>
                    <span className="mt-1 block text-xs leading-snug text-ink-600">{s.label}</span>
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, x: 36 }}
              animate={reduce ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 0.8, 0.3, 1] }}
              className="min-w-0"
            >
              <AnalyticsWindow />
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-edge bg-white">
        <ul className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-sm text-ink-600">
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 text-royal" /> {label}
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES: tabbed rail + detail panel */}
      <section className="band">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead eyebrow="What We Do" title="Complete Growth Engine" intro="From traffic acquisition to revenue optimization — we build the complete digital marketing and monetization system that scales your business." />
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="mt-8">
            <AdBanner
              title="Sponsored"
              to="/offer"
              image="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=150&fit=crop"
              onClick={() => track('ad_click', { location: 'home_top_ad' })}
            />
          </AnimatedSection>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
            <div role="tablist" aria-label="Services" aria-orientation="vertical" className="flex flex-col gap-2">
              {HOME_SERVICES.map((s, i) => {
                const Icon = s.icon
                const on = svc === i
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    id={`svc-tab-${i}`}
                    aria-selected={on}
                    aria-controls="svc-panel"
                    onClick={() => setSvc(i)}
                    className={`group relative flex items-center gap-4 rounded-md border px-4 py-3 text-left transition ${on ? 'border-royal bg-white shadow-[4px_4px_0_#16b9d4]' : 'border-edge bg-white/70 hover:border-royal-300 hover:bg-white'}`}
                  >
                    <HexTile icon={Icon} size={40} solid={on} />
                    <span className={`flex-1 font-display text-base font-semibold ${on ? 'text-royal' : 'text-ink'}`}>{s.title}</span>
                    <ArrowRight className={`h-4 w-4 transition ${on ? 'translate-x-0 text-royal' : '-translate-x-1 text-royal-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
                  </button>
                )
              })}
            </div>

            <div key={active.title} id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${svc}`} className="card animate-fade-up p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <HexTile icon={ActiveIcon} size={64} />
                <div className="hidden h-2 w-24 -skew-x-[32deg] bg-cyan sm:block" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-bold sm:text-3xl">{active.title}</h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-600">{active.description}</p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {active.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-ink-700">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-royal-50 text-royal"><Check className="h-3.5 w-3.5" /></span> {f}
                  </li>
                ))}
              </ul>
              {active.image && (
                <img src={active.image} alt={active.title} loading="lazy" className="mt-6 h-40 w-full rounded-md border border-edge object-cover sm:h-48" />
              )}
              <Link to={active.link || '/service'} className="btn btn-primary mt-8">
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Why Choose Adarbiq?" intro="We combine technical expertise with creative vision to deliver exceptional results that drive real business growth." />
          </AnimatedSection>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {WHY_HOME.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.07}>
                <div className="card card-hover group h-full p-6 text-center sm:p-7">
                  <HexTile icon={p.icon} size={56} className="mx-auto" />
                  <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS: horizontal rail with a widening spread line */}
      <section className="band-rev">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Our Proven Process" intro="A systematic approach to digital marketing success that has generated millions in revenue for our clients." />
          </AnimatedSection>
          <div className="mt-14">
            <ProcessRail steps={PROCESS_HOME} />
          </div>
        </div>
      </section>

      {/* REVENUE ENGINE + channel explorer */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Complete Revenue Engine" intro="Our end-to-end system turns traffic into profit using paid media, SEO, CRO, affiliates and accurate analytics." />
          </AnimatedSection>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVENUE_ENGINE.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.07}>
                <div className="card card-hover group flex h-full flex-col p-6">
                  <HexTile icon={item.icon} size={52} />
                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{item.desc}</p>
                  {item.image && (
                    <img src={item.image} alt={item.title} loading="lazy" className="mt-5 h-28 w-full rounded-md border border-edge object-cover" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-14">
            <AnimatedSection>
              <ChannelExplorer />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials items={HOME_TESTIMONIALS} />

      <CTASection
        heading="Ready to Scale Your Revenue?"
        sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
        primary={{ to: '/contact', label: 'Get Free Audit' }}
        secondary={{ to: '/service', label: 'View Services' }}
        onPrimaryClick={() => track('cta_click', { location: 'home_bottom_cta' })}
      />
    </>
  )
}
