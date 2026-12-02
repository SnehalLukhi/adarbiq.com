import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from './AnimatedSection'

const CTASection = ({
  heading = 'Ready to grow faster?',
  sub = 'Get a free strategy session and tailored quote.',
  primary = { to: '/contact', label: 'Get Started' },
  secondary = { to: '/service', label: 'See Services' },
  onPrimaryClick,
}) => (
  <section className="band-cta relative mt-16 overflow-hidden text-white sm:mt-24">
    {/* cyan angled shapes */}
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] md:block" aria-hidden="true">
      <div className="absolute inset-y-0 left-[14%] w-[34%] -skew-x-[24deg] bg-cyan" />
      <div className="absolute inset-y-0 left-[54%] w-[7%] -skew-x-[24deg] bg-white/20" />
      <div className="absolute inset-y-0 left-[68%] w-[2%] -skew-x-[24deg] bg-cyan" />
    </div>
    <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rotate-45 border border-white/20" aria-hidden="true" />
    <div className="container-x relative">
      <AnimatedSection>
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold leading-tight !text-white sm:text-[2.6rem]">{heading}</h2>
            <p className="mt-4 max-w-xl text-royal-100 sm:text-lg">{sub}</p>
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link to={primary.to} onClick={onPrimaryClick} className="btn btn-light">
              {primary.label} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={secondary.to} className="btn btn-outline-light bg-royal">
              {secondary.label}
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
)

export default CTASection
