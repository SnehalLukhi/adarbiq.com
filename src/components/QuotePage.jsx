import { Check, ShieldCheck } from 'lucide-react'
import DemoForm from './DemoForm'
import AnimatedSection from './AnimatedSection'
import { PageHero } from './Section'

// Shared layout for the general quote request page: what is included, plus the form.
export default function QuotePage({ eyebrow, title, intro, crumbs, fields, includesTitle = 'What’s included', includes, note, submitLabel, eventName, mailSubject }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} crumbs={crumbs} />

      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.45fr]">
          <aside className="space-y-5 lg:order-1">
            <AnimatedSection>
              <div className="card p-6">
                <h2 className="text-lg font-bold">{includesTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {includes.map((i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-ink-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-royal-50 text-royal"><Check className="h-3.5 w-3.5" /></span> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            <p className="flex gap-3 rounded-md border border-edge bg-mist p-4 text-xs leading-relaxed text-ink-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
              This form is a front-end demo: it validates your answers in the browser and gives you a prefilled email to send. Nothing is submitted from this page.
            </p>
          </aside>

          <AnimatedSection delay={0.1} className="lg:order-2">
            <div className="card card-flat border-royal-300 p-6 shadow-lift sm:p-8">
              <DemoForm fields={fields} submitLabel={submitLabel} eventName={eventName} mailSubject={mailSubject} successTitle="Request checked. Nothing was sent." />
              {note && <p className="num mt-5 text-xs text-ink-600">{note}</p>}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
