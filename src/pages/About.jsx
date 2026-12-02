import { Award, BarChart3, Brain, CheckCircle, DollarSign, Eye, Rocket, Search, Shield, Target, TrendingUp, Zap } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import Testimonials from '../components/Testimonials'
import { HexTile } from '../components/Decor'
import { PageHero, SectionHead } from '../components/Section'
import { ABOUT_TESTIMONIALS } from '../data/siteContent'
import { track } from '../utils/tracking'

const VALUES = [
  { icon: Target, title: 'Performance-Driven', description: 'We focus on measurable results and ROI-driven strategies that deliver real business value' },
  { icon: Brain, title: 'Data Intelligence', description: 'We leverage advanced analytics and AI to make informed decisions and optimize campaigns' },
  { icon: Zap, title: 'Innovation First', description: 'We embrace cutting-edge technologies and creative solutions to stay ahead of the curve' },
  { icon: Shield, title: 'Transparency', description: 'We maintain complete transparency in our processes, reporting, and client relationships' },
]

const TEAM = [
  { name: 'Sarah Johnson', role: 'CEO & Founder', expertise: 'Digital Strategy & Growth', description: '15+ years in digital marketing, former Google Ads strategist' },
  { name: 'Michael Chen', role: 'CTO', expertise: 'Technical Innovation', description: 'Expert in marketing automation and analytics platforms' },
  { name: 'Emily Rodriguez', role: 'Head of Growth', expertise: 'Performance Marketing', description: 'Specialized in paid media and conversion optimization' },
]

const TEAM_AREAS = [
  { icon: Search, title: 'Search Marketing', desc: 'SEO specialists and Google Ads experts who drive qualified traffic and maximize conversion rates.' },
  { icon: BarChart3, title: 'Analytics & CRO', desc: 'Data analysts and conversion optimization experts who turn insights into revenue growth.' },
  { icon: Rocket, title: 'Growth Strategy', desc: 'Strategic thinkers who develop scalable marketing systems and revenue optimization strategies.' },
]

const ACHIEVEMENTS = [
  { icon: DollarSign, title: '$50M+ Revenue Generated', description: 'For our clients through strategic digital marketing campaigns' },
  { icon: BarChart3, title: '500% Average ROAS', description: 'Across all paid media campaigns we manage' },
  { icon: TrendingUp, title: '300% Growth Rate', description: 'Average client revenue increase within first year' },
  { icon: Award, title: 'Industry Recognition', description: 'Certified Google, Meta, and LinkedIn marketing partners' },
]

const STATS = [
  { n: '5+', l: 'Years Experience' },
  { n: '500+', l: 'Campaigns Managed' },
  { n: '150+', l: 'Happy Clients' },
  { n: '24/7', l: 'Support' },
]

const Hl = ({ children }) => <span className="font-semibold text-royal">{children}</span>

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Our Mission"
        title="About Adarbiq"
        intro="We're the digital marketing and revenue growth experts who turn traffic into profit. Our data-driven approach and innovative strategies help businesses scale faster than ever."
        crumbs={[{ label: 'About' }]}
      />

      {/* Who we are */}
      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <AnimatedSection>
            <div className="eyebrow mb-4">Our Story</div>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Who We Are</h2>
            <div className="rule-spread mt-5" aria-hidden="true" />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-600 sm:text-lg">
              <p>
                Adarbiq is a <Hl>performance-driven digital marketing agency</Hl> specializing in revenue growth, conversion optimization, and scalable marketing systems. Founded in 2019, we&apos;ve evolved from a small startup to a trusted growth partner for businesses worldwide.
              </p>
              <p>
                Our team of <Hl>certified digital marketing experts</Hl>, data analysts, and growth strategists work together to deliver measurable results that drive business growth and maximize ROI across all digital channels.
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s) => (
                <li key={s.l} className="border-l-2 border-cyan pl-4">
                  <span className="num block text-2xl font-semibold text-royal">{s.n}</span>
                  <span className="mt-0.5 block text-xs text-ink-600">{s.l}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.1} x={24}>
            <div className="relative pb-3 pr-3">
              <div className="absolute inset-0 left-3 top-3 rounded-md border border-royal-200 bg-royal-50" aria-hidden="true" />
              <ul className="card card-flat relative grid gap-4 border-royal p-6 sm:p-7">
                <li className="flex items-center gap-4 rounded-sm border border-edge bg-mist px-5 py-5">
                  <HexTile icon={TrendingUp} size={52} />
                  <div>
                    <div className="num text-2xl font-semibold text-ink">500% ROAS</div>
                    <div className="text-sm text-ink-600">Average</div>
                  </div>
                </li>
                <li className="flex items-center gap-4 rounded-sm border border-edge bg-mist px-5 py-5">
                  <HexTile icon={DollarSign} size={52} />
                  <div>
                    <div className="num text-2xl font-semibold text-ink">$50M+</div>
                    <div className="text-sm text-ink-600">Revenue Generated</div>
                  </div>
                </li>
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Core values */}
      <section className="band">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Our Core Values" intro="These values guide everything we do and shape our company culture in the digital marketing space." />
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="mt-8">
            <AdBanner title="Partner Offer" to="/offer" onClick={() => track('ad_click', { location: 'about_top_ad' })} />
          </AnimatedSection>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.07}>
                <div className="card card-hover group h-full p-6">
                  <HexTile icon={v.icon} size={52} />
                  <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <AnimatedSection>
            <div className="card h-full p-7 sm:p-8">
              <HexTile icon={Target} size={56} />
              <h2 className="mt-5 text-2xl font-bold">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                To empower businesses through <Hl>data-driven digital marketing strategies</Hl> that drive measurable growth, enhance conversion rates, and create sustainable revenue streams that scale with their success.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <div className="card h-full p-7 sm:p-8">
              <HexTile icon={Eye} size={56} />
              <h2 className="mt-5 text-2xl font-bold">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-600">
                To be the <Hl>leading digital marketing and monetization partner</Hl>, recognized globally for our innovative approach, exceptional ROI delivery, and commitment to transforming businesses into revenue-generating powerhouses.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team */}
      <section className="band-rev">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Meet Our Expert Team" intro="Our diverse team of certified digital marketing experts brings together years of experience, cutting-edge knowledge, and passion for driving measurable results." />
          </AnimatedSection>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TEAM.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * 0.08}>
                <div className="card card-hover h-full p-6 text-center">
                  <span className="relative mx-auto flex h-20 w-20 rotate-45 items-center justify-center border-2 border-royal bg-white" aria-hidden="true">
                    <span className="num -rotate-45 text-2xl font-semibold text-royal">{m.name.charAt(0)}</span>
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center bg-cyan text-white">
                      <CheckCircle className="-rotate-45 h-3.5 w-3.5" />
                    </span>
                  </span>
                  <h3 className="mt-6 text-lg font-bold">{m.name}</h3>
                  <div className="mt-1 text-sm font-semibold text-royal">{m.role}</div>
                  <div className="num mt-1 text-[11px] uppercase tracking-wider text-ink-600">{m.expertise}</div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{m.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TEAM_AREAS.map((a, i) => (
              <AnimatedSection key={a.title} delay={0.1 + i * 0.08}>
                <div className="card card-flat flex h-full gap-4 p-5">
                  <HexTile icon={a.icon} size={44} />
                  <div>
                    <h3 className="font-bold">{a.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">{a.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead align="center" title="Our Achievements" intro="Real results that speak to our expertise and commitment to client success." />
          </AnimatedSection>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((a, i) => (
              <AnimatedSection key={a.title} delay={i * 0.07}>
                <div className="card card-hover group h-full p-6">
                  <HexTile icon={a.icon} size={52} />
                  <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{a.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Testimonials items={ABOUT_TESTIMONIALS} />

      <CTASection
        heading="Ready to Scale Your Business?"
        sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
        primary={{ to: '/contact', label: 'Get Free Audit' }}
        secondary={{ to: '/service', label: 'View Services' }}
        onPrimaryClick={() => track('cta_click', { location: 'about_bottom_cta' })}
      />
    </>
  )
}
