import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Mail, Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'
import { CONTACT, NAV, SERVICES } from '../data/siteContent'
import { HexTile } from '../components/Decor'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)
  const dropRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [pathname])

  // Escape + outside click for dropdown
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false)
        setMenuOpen(false)
      }
    }
    const onDown = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setServicesOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [])

  // Lock body scroll while the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const openServices = () => {
    clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeServicesSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140)
  }

  const marker = (active) => (
    <span
      aria-hidden="true"
      className={`absolute left-0 top-1/2 h-[7px] w-[7px] -translate-y-1/2 rotate-45 bg-cyan transition-all duration-200 ${active ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
    />
  )
  const linkBase = 'relative py-2 pl-4 pr-1 text-[15px] font-semibold transition'
  const servicesActive = pathname.startsWith('/service')

  return (
    <header className="sticky top-0 z-50">
      {/* Utility strip */}
      <div className="border-b border-edge bg-mist">
        <div className="container-x flex items-center justify-between py-1.5 text-xs text-ink-600">
          <a href={`mailto:${CONTACT.email}`} className="num inline-flex items-center gap-1.5 hover:text-royal">
            <Mail className="h-3.5 w-3.5 text-royal" /> {CONTACT.email}
          </a>
          <span className="num hidden items-center gap-2 sm:inline-flex">
            <span className="live-dot" aria-hidden="true" /> Free strategy consultation available
          </span>
        </div>
      </div>

      {/* Main bar */}
      <nav aria-label="Main" className={`border-b bg-white transition-shadow duration-300 ${scrolled ? 'border-edge shadow-card' : 'border-edge'}`}>
        <div className="container-x relative flex h-[4.25rem] items-center justify-between gap-6">
          <Link to="/" aria-label="Adarbiq home" className="flex shrink-0 items-center">
            <img src={logo} alt="Adarbiq" className="h-9 w-auto" width="150" height="40" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) =>
              item.name === 'Services' ? (
                <div key={item.name} ref={dropRef} className="relative" onMouseEnter={openServices} onMouseLeave={closeServicesSoon}>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={`${linkBase} inline-flex items-center gap-1 ${servicesActive ? 'text-royal' : 'text-ink hover:text-royal'}`}
                  >
                    {marker(servicesActive)}
                    Services <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    className={`absolute -left-20 top-full z-50 w-[33rem] pt-3 xl:left-0 xl:w-[41rem] transition duration-150 ${servicesOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'}`}
                  >
                    <div className="card card-flat grid grid-cols-[1.45fr_1fr] overflow-hidden border-royal-300 shadow-lift">
                      <ul className="p-2">
                        {SERVICES.map((s) => {
                          const Icon = s.icon
                          return (
                            <li key={s.slug}>
                              <Link to={`/service/${s.slug}`} tabIndex={servicesOpen ? 0 : -1} className="group flex items-start gap-3.5 rounded-md p-3 transition hover:bg-mist">
                                <HexTile icon={Icon} size={42} />
                                <span>
                                  <span className="block text-sm font-semibold text-ink group-hover:text-royal">{s.name}</span>
                                  <span className="mt-0.5 block text-xs leading-snug text-ink-600">{s.tagline}</span>
                                </span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                      <div className="relative flex flex-col justify-between overflow-hidden bg-royal p-5 text-white">
                        <div className="pointer-events-none absolute -right-6 top-0 h-full w-16 -skew-x-[24deg] bg-cyan" aria-hidden="true" />
                        <div className="pointer-events-none absolute right-12 top-0 h-full w-2 -skew-x-[24deg] bg-white/25" aria-hidden="true" />
                        <div className="relative">
                          <ul className="space-y-1 text-sm font-semibold">
                            <li>
                              <Link to="/service" tabIndex={servicesOpen ? 0 : -1} className="group/l flex items-center justify-between gap-3 border-b border-white/20 py-2.5 hover:text-cyan-200">
                                Services <ArrowRight className="h-4 w-4 transition-transform group-hover/l:translate-x-1" />
                              </Link>
                            </li>
                            <li>
                              <Link to="/offer" tabIndex={servicesOpen ? 0 : -1} className="group/l flex items-center justify-between gap-3 border-b border-white/20 py-2.5 hover:text-cyan-200">
                                Growth &amp; Monetisation Blueprint <ArrowRight className="h-4 w-4 transition-transform group-hover/l:translate-x-1" />
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <Link to="/quote" tabIndex={servicesOpen ? 0 : -1} className="btn btn-light relative mt-8 !py-2.5">
                          Get Quote <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.name} to={item.href} end className={({ isActive }) => `${linkBase} ${isActive ? 'text-royal' : 'text-ink hover:text-royal'}`}>
                  {({ isActive }) => (
                    <>
                      {marker(isActive)}
                      {item.name}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </div>

          <div className="hidden lg:block">
            <Link to="/quote" className="btn btn-primary !py-2.5">
              Get Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-royal/40 text-royal transition hover:bg-royal-50 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile: backdrop + full-height right sheet */}
      <div
        className={`fixed inset-0 z-[60] bg-ink/45 transition-opacity duration-200 lg:hidden ${menuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(88vw,22rem)] flex-col border-l-4 border-cyan bg-white shadow-lift transition duration-300 ease-out lg:hidden ${menuOpen ? 'visible translate-x-0 opacity-100' : 'invisible translate-x-8 opacity-0'}`}
      >
        <div className="flex items-center justify-between border-b border-edge bg-mist px-5 py-3.5">
          <img src={logo} alt="" className="h-8 w-auto" width="150" height="40" />
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-royal/40 text-royal hover:bg-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-3">
          <ul className="divide-y divide-edge">
            {NAV.map((item) =>
              item.name === 'Services' ? (
                <li key={item.name}>
                  <button type="button" aria-expanded={mobileServices} onClick={() => setMobileServices((v) => !v)} className="flex w-full items-center justify-between py-4 font-display text-lg font-semibold">
                    <span className="flex items-center gap-3">
                      <span className={`h-2 w-2 rotate-45 ${servicesActive ? 'bg-cyan' : 'bg-edge'}`} aria-hidden="true" />
                      Services
                    </span>
                    <span className={`flex h-7 w-7 items-center justify-center border transition-colors ${mobileServices ? 'border-royal bg-royal text-white' : 'border-edge text-royal'}`}>
                      <ChevronDown className={`h-4 w-4 transition-transform ${mobileServices ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  <div data-open={mobileServices} className="acc-panel">
                    <div>
                      <ul className="space-y-1 pb-3 pl-5">
                        {SERVICES.map((s) => {
                          const Icon = s.icon
                          return (
                            <li key={s.slug}>
                              <Link to={`/service/${s.slug}`} tabIndex={mobileServices && menuOpen ? 0 : -1} className="flex items-center gap-3 rounded-md px-2 py-2.5 text-sm text-ink-700 hover:bg-mist hover:text-royal">
                                <Icon className="h-4 w-4 text-royal" /> {s.name}
                              </Link>
                            </li>
                          )
                        })}
                        <li>
                          <Link to="/service" tabIndex={mobileServices && menuOpen ? 0 : -1} className="block rounded-md px-2 py-2.5 text-sm font-semibold text-royal">Services</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.name}>
                  <NavLink to={item.href} end className={({ isActive }) => `flex items-center gap-3 py-4 font-display text-lg font-semibold ${isActive ? 'text-royal' : 'text-ink'}`}>
                    {({ isActive }) => (
                      <>
                        <span className={`h-2 w-2 rotate-45 ${isActive ? 'bg-cyan' : 'bg-edge'}`} aria-hidden="true" />
                        {item.name}
                      </>
                    )}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="border-t border-edge p-5">
          <Link to="/quote" className="btn btn-primary w-full">
            Get Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
