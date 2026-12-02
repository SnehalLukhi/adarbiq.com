import AnimatedSection from './AnimatedSection'
import { PROCESS_HOME } from '../data/siteContent'

const COLS = {
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
}

// Horizontal process rail. Two lines start together at step 01 and widen to a spread at the last step.
export default function ProcessRail({ steps = PROCESS_HOME }) {
  const six = steps.length > 5
  return (
    <ol className={`relative grid gap-8 md:gap-5 ${COLS[steps.length] || COLS[5]}`}>
      <svg viewBox="0 0 100 44" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-[10%] top-0 hidden h-11 w-[80%] ${six ? 'lg:block' : 'md:block'}`} aria-hidden="true">
        <path d="M0 22 L100 6" stroke="#2446d8" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M0 22 L100 38" stroke="#16b9d4" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className={`absolute bottom-4 left-[21px] top-4 w-px bg-edge ${six ? 'sm:hidden' : 'md:hidden'}`} aria-hidden="true" />
      {steps.map((s, i) => (
        <li key={s.n} className="relative md:text-center">
          <AnimatedSection delay={i * 0.07} className="flex gap-5 md:block">
            <span className="relative z-10 flex h-11 w-11 shrink-0 rotate-45 items-center justify-center border-2 border-royal bg-white md:mx-auto" aria-hidden="true">
              <span className="num -rotate-45 text-sm font-semibold text-royal">{s.n}</span>
            </span>
            <div className="md:mt-6">
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.desc}</p>
            </div>
          </AnimatedSection>
        </li>
      ))}
    </ol>
  )
}
