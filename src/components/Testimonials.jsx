import { Quote, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { SectionHead } from './Section'

// Client quotes in Adarbiq's card language. Pass tone="white" or tone="band" to match the neighbouring sections.
const Testimonials = ({ items = [], tone = 'band' }) => {
  if (!items.length) return null
  return (
    <section className={tone === 'band' ? 'band' : 'bg-white py-16 sm:py-20'}>
      <div className="container-x">
        <AnimatedSection>
          <SectionHead align="center" eyebrow="Client Love" title="What Clients Say" />
        </AnimatedSection>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.08}>
              <figure className="card card-hover relative flex h-full flex-col p-6 sm:p-7">
                <Quote className="absolute right-6 top-6 h-7 w-7 text-royal-200" aria-hidden="true" />
                <div className="mb-4 flex gap-0.5" role="img" aria-label={`${t.rating || 5} out of 5 stars`}>
                  {[...Array(t.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current text-cyan" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-ink-600 sm:text-[15px]">&ldquo;{t.content}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-edge pt-4">
                  <span className="flex h-10 w-10 shrink-0 rotate-45 items-center justify-center border-2 border-royal bg-white" aria-hidden="true">
                    <span className="num -rotate-45 text-sm font-semibold text-royal">{(t.name || '?').charAt(0)}</span>
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block text-xs text-ink-600">{t.role}{t.company ? `, ${t.company}` : ''}</span>
                  </span>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
