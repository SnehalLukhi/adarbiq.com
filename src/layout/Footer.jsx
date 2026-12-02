import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Check, Clock, Heart, Mail, MapPin } from 'lucide-react'
import logo from '../assets/logo-on-dark.svg'
import { CONTACT, FOOTER_LINKS, FOOTER_SERVICES } from '../data/siteContent'
import { SpreadLines } from '../components/Decor'
import { track } from '../utils/tracking'

const Footer = () => {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [checked, setChecked] = useState(false)
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  // Front-end demo: nothing is stored or sent. Only an anonymous event name is counted in the browser.
  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    track('newsletter_signup', { demo: true, location: 'footer' })
    setChecked(true)
    setEmail('')
  }

  return (
    <footer className="slant-top relative overflow-hidden bg-royal-900 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-[var(--sl)] opacity-60" aria-hidden="true">
        <SpreadLines tone="dark" className="h-20 sm:h-28" />
      </div>

      {/* Newsletter band */}
      <div className="container-x relative pt-16 sm:pt-20">
        <div className="flex flex-col gap-6 border border-white/20 bg-royal-800/70 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-xl font-bold !text-white">Get growth tips in your inbox</h3>
            <p className="mt-1.5 text-sm text-royal-200">Monthly insights on performance marketing &amp; monetisation. No spam.</p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full max-w-md">
            <div className="flex gap-2">
              <label htmlFor="footer-email" className="sr-only">Email</label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="min-w-0 flex-1 rounded-md border border-white/30 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-400 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40"
              />
              <button type="submit" className="btn btn-light shrink-0 !py-2.5">
                {checked ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                Subscribe
              </button>
            </div>
            {checked && (
              <p role="status" className="num mt-2 text-[11px] text-royal-200">
                Demo form: nothing was sent or stored. Email {CONTACT.email} to reach Adarbiq.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="container-x relative pb-12 pt-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link to="/" aria-label="Adarbiq home" className="inline-block">
              <img src={logo} alt="Adarbiq" className="h-9 w-auto" width="150" height="40" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-royal-200">
              Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue with data-driven campaigns.
            </p>
          </div>

          <div>
            <h3 className="num mb-4 text-xs font-medium uppercase tracking-[0.18em] !text-cyan">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.name}>
                  <Link to={s.href} className="text-white/90 transition hover:text-cyan">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="num mb-4 text-xs font-medium uppercase tracking-[0.18em] !text-cyan">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((l) => (
                <li key={l.name}>
                  <Link to={l.href} className="text-white/90 transition hover:text-cyan">{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="num mb-4 text-xs font-medium uppercase tracking-[0.18em] !text-cyan">Contact Info</h3>
            <ul className="space-y-4 text-sm text-white/90">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-cyan">{CONTACT.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <address className="not-italic leading-relaxed">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <span className="leading-relaxed">
                  {CONTACT.hoursShort.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-5 text-xs text-royal-200 sm:flex-row sm:items-center">
          <p>&copy; {year} Adarbiq. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 fill-current text-cyan" aria-label="love" /> by Adarbiq Team
          </p>
          <p className="num">Dashboard figures on this site are demo data, not client results.</p>
          <button type="button" onClick={toTop} className="inline-flex items-center gap-1.5 text-white transition hover:text-cyan">
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
