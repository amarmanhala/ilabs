import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/dm-sans/index.css'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import './App.css'
import PaymentCard from './PaymentCard'
import CurrencySection from './CurrencySection'
import CashbackSection from './CashbackSection'
import ToolPayments from './ToolPayments'
import TorontoPicks from './TorontoPicks'
import EverydayCard from './EverydayCard'
import SupportSection from './SupportSection'
import HomeFaq from './HomeFaq'
import Footer from './Footer'
import GetAxia from './GetAxia'
import MembershipTerms from './MembershipTerms'
import Company from './Company'
import Pricing from './Pricing'
import HelpCenter from './HelpCenter'

const isGetAxia = /^\/get-axia\/?$/.test(location.pathname)
const isMembershipTerms = /^\/membership-terms\/?$/.test(location.pathname)
const isCompany = /^\/company\/?$/.test(location.pathname)
const isPricing = /^\/(pricing|compare)\/?$/.test(location.pathname)
const isHelp = /^\/help(?:\/[^/]+)?\/?$/.test(location.pathname)
const isLightPage = isMembershipTerms || isCompany || isPricing
const isPersonal = !isLightPage && !isGetAxia && !isHelp

function AxiaBrand() {
  const metal = useId()
  return (
    <a href={isPersonal ? '#' : '/'} aria-label="AXIA by Ideating Labs, home" className="brand">
      <svg viewBox="-3 -3 173 42" aria-hidden="true">
        <linearGradient id={metal} x2="12%" y2="100%">
          <stop stopColor="currentColor" />
          <stop offset=".5" stopColor="currentColor" stopOpacity=".64" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        {/* Same stroke geometry as axiaDistance in the card shader. */}
        <path d="M0 36 23.5 0 47 36M8.5 24.5H38 M54.5 0 93.5 36M54.5 36 93.5 0
          M106.5 0V36 M120 36 143.5 0 167 36M128.5 24.5H158.5"
          fill="none" stroke={`url(#${metal})`} strokeWidth="4.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>By Ideating Labs</span>
    </a>
  )
}

function Header() {
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navigationId = useId()
  const [menuOpen, setMenuOpen] = useState(false)
  const appHref = isGetAxia ? '#download' : '/get-axia'

  useEffect(() => {
    if (!menuOpen) return
    const mobile = matchMedia('(max-width: 820px)')
    const closeOnResize = () => {
      if (!mobile.matches) setMenuOpen(false)
    }
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false)
    }
    mobile.addEventListener('change', closeOnResize)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      mobile.removeEventListener('change', closeOnResize)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [menuOpen])

  useLayoutEffect(() => {
    const bar = header.current!
    const boundary = document.querySelector(isGetAxia ? '.site-footer' : '.header-tone-boundary')
    let lastY = window.scrollY
    const update = () => {
      bar.toggleAttribute('data-light', !boundary || boundary.getBoundingClientRect().top <= bar.offsetHeight)
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
      if (y > 0 && Math.abs(y - lastY) < 8) return
      bar.toggleAttribute('data-hidden', !isPricing && y > lastY && y > 0)
      lastY = y
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header ref={header} className="site-header" data-light={isLightPage || undefined}
      data-menu-open={menuOpen || undefined}
      onKeyDown={event => {
        if (menuOpen && !event.defaultPrevented && event.key === 'Escape') {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}>
      <AxiaBrand />
      <button ref={menuButton} className="header-menu-toggle" type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}
        aria-controls={navigationId} onClick={() => setMenuOpen(!menuOpen)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
          strokeLinecap="round" aria-hidden="true">
          <path d={menuOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>
      <nav id={navigationId} aria-label="Main navigation" onClick={event => {
        if (event.target instanceof Element && event.target.closest('a')) setMenuOpen(false)
      }}>
        <a href="/" aria-current={isPersonal ? 'page' : undefined}>Personal</a>
        <a href="/pricing" aria-current={isPricing ? 'page' : undefined}>Pricing</a>
        <a href="/company" aria-current={isCompany ? 'page' : undefined}>Company</a>
      </nav>
      <a className="cta header-desktop-app" href={appHref}>Get AXIA</a>
    </header>
  )
}

function CardDisplay() {
  return (
    <div className="card-display">
      <div className="header-tone-boundary" aria-hidden="true" />
      <figure className="card-position">
        <PaymentCard />
        <figcaption>A premium steel card you can customize.</figcaption>
      </figure>
    </div>
  )
}

function App() {
  return (
    <div className={isLightPage ? 'premium light-page' : 'premium'}>
      <Header />
      {isHelp ? <HelpCenter /> : isPricing ? <Pricing /> : isCompany ? <Company /> : isMembershipTerms ? <MembershipTerms /> : isGetAxia ? <GetAxia /> : <main>
        <section className="hero page-intro" data-card-stage aria-labelledby="premium-title">
          <h1 id="premium-title">Get rewarded for spending <span>at home and abroad</span></h1>
          <p className="intro">
            Use your AXIA Premium card at home or overseas and earn up to 2% cashback on eligible purchases. Plus, enjoy perks for work and travel.
          </p>
          <a className="cta" href="/get-axia">Get AXIA</a>
          <CardDisplay />
        </section>
        <CurrencySection />
        <CashbackSection />
        <ToolPayments />
        <TorontoPicks />
        <EverydayCard />
        <SupportSection />
        <HomeFaq />
      </main>}
      <Footer><AxiaBrand /></Footer>
    </div>
  )
}

export default App
