import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Clock, GraduationCap, MapPin, Plus, Rocket, ShieldCheck, Trophy, CheckCircle } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import { HexTile } from '../components/Decor'
import { PageHero, SectionHead } from '../components/Section'
import { JOBS } from '../data/siteContent'
import { track } from '../utils/tracking'

const BENEFITS = [
  { icon: Trophy, title: 'Performance Bonuses', description: 'Revenue-share and KPI bonuses for real impact' },
  { icon: GraduationCap, title: 'Learning Budget', description: 'Courses, tools, and conferences covered' },
  { icon: ShieldCheck, title: 'Remote-first Culture', description: 'Flexible hours and async collaboration' },
  { icon: Rocket, title: 'High-growth Environment', description: 'Ship fast, measure, and scale winners' },
]

const HIRING = [
  { step: '1', title: 'Application', description: 'Share your resume, portfolio, and impact highlights' },
  { step: '2', title: 'Initial Review', description: "We assess experience and outcomes you've driven" },
  { step: '3', title: 'Interview', description: 'Skills chat and a short practical exercise' },
  { step: '4', title: 'Decision', description: 'Offer with clear KPIs and growth path' },
]

export default function Career() {
  const [open, setOpen] = useState(0)

  return (
    <>
      <PageHero
        eyebrow="We're hiring"
        title="Join Our Growth & Monetisation Team"
        intro="Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships."
        crumbs={[{ label: 'Career' }]}
      />

      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead title="Why Work at Adarbiq?" intro="Own outcomes, not tickets. We reward experiments that move the needle on revenue and customer lifetime value." />
          </AnimatedSection>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((v, i) => (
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

      <section id="roles" className="band scroll-mt-28">
        <div className="container-x">
          <SectionHead title="Open Roles" intro="We hire builders who think in experiments, unit economics, and growth loops." />
          <ul className="mt-10 space-y-3">
            {JOBS.map((job, i) => {
              const isOpen = open === i
              return (
                <li key={job.title} className={`card card-flat overflow-hidden transition-colors ${isOpen ? 'border-royal shadow-lift' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`job-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full flex-wrap items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-mist/70 sm:px-6"
                    >
                      <span>
                        <span className="num block text-[11px] uppercase tracking-wider text-royal">{job.department}</span>
                        <span className="mt-1 block font-display text-lg font-semibold text-ink">{job.title}</span>
                      </span>
                      <span className="num flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-600">
                        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                        <span className="inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{job.type}</span>
                        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{job.experience}</span>
                        <span className={`flex h-7 w-7 items-center justify-center rounded-sm border transition-colors ${isOpen ? 'border-royal bg-royal text-white' : 'border-edge text-royal'}`}>
                          <Plus className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-45' : ''}`} />
                        </span>
                      </span>
                    </button>
                  </h3>
                  <div id={`job-${i}`} data-open={isOpen} className="acc-panel">
                    <div>
                      <div className="grid gap-6 border-t border-edge px-5 py-6 sm:px-6 md:grid-cols-[1.2fr_1fr]">
                        <div>
                          <p className="text-sm leading-relaxed text-ink-600">{job.summary}</p>
                          <div className="mt-5 flex flex-wrap gap-3">
                            <Link to="/career/apply" state={{ role: job.title }} tabIndex={isOpen ? 0 : -1} onClick={() => track('apply_full_click', { role: job.title })} className="btn btn-primary">
                              Quick Apply <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link to="/career/apply" state={{ role: job.title }} tabIndex={isOpen ? 0 : -1} onClick={() => track('apply_full_click', { role: job.title })} className="btn btn-ghost">
                              Full Application
                            </Link>
                          </div>
                        </div>
                        <div>
                          <h4 className="num text-xs uppercase tracking-wider text-ink-600">Requirements:</h4>
                          <ul className="mt-3 space-y-2 text-sm">
                            {job.requirements.map((r) => (
                              <li key={r} className="flex gap-2.5"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{r}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <AnimatedSection>
            <SectionHead title="Our Hiring Process" intro="Simple, transparent, and fast. Here's how we collaborate from the first chat to joining." />
          </AnimatedSection>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIRING.map((s, i) => (
              <li key={s.step}>
                <AnimatedSection delay={i * 0.08} className="h-full">
                  <div className="card card-hover h-full p-6">
                    <span className="num flex h-10 w-10 rotate-45 items-center justify-center border-2 border-royal bg-white" aria-hidden="true">
                      <span className="-rotate-45 text-sm font-semibold text-royal">{s.step}</span>
                    </span>
                    <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.description}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection heading="Don't see your role?" sub="Send your resume and portfolio. We'll reach out when there's a fit." onPrimaryClick={() => track('cta_click', { location: 'career_bottom_cta' })} />
    </>
  )
}
