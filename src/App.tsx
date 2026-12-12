import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/dm-sans/index.css'
import { useId, useLayoutEffect, useRef } from 'react'
import './App.css'
import PaymentCard from './PaymentCard'
import CurrencySection from './CurrencySection'
import CashbackSection from './CashbackSection'
import ToolPayments from './ToolPayments'
import TorontoPicks from './TorontoPicks'
import EverydayCard from './EverydayCard'
import SupportSection from './SupportSection'
import Footer from './Footer'
import GetAxia from './GetAxia'

const download = 'https://plasma.org/#download'
const isGetAxia = /^\/get-axia\/?$/.test(location.pathname)

function AxiaBrand() {
  const metal = useId()
  return (
    <a href={isGetAxia ? '/' : '#'} aria-label="AXIA by Ideating Labs, home" className="brand">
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

  useLayoutEffect(() => {
    const bar = header.current!
    const boundary = document.querySelector(isGetAxia ? '.site-footer' : '.header-tone-boundary')!
    let lastY = window.scrollY
    const update = () => {
      bar.toggleAttribute('data-light', boundary.getBoundingClientRect().top <= bar.offsetHeight)
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
      if (y > 0 && Math.abs(y - lastY) < 8) return
      bar.toggleAttribute('data-hidden', y > lastY && y > 0)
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
    <header ref={header} className="site-header">
      <AxiaBrand />
      <nav aria-label="Main navigation">
        <div className="personal">
          <a href="https://plasma.org/personal">Personal</a>
          <details
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
            }}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary aria-label="Personal links" />
            <div className="personal-links">
              <a href="https://plasma.org/global-account">Global Account</a>
              <a href="https://plasma.org/stablecoin-card">Stablecoin Card</a>
              <a href="https://plasma.org/travel">Travel</a>
              <a href="https://plasma.org/rewards">Rewards</a>
              <a href="https://plasma.org/aed-account">AED Account</a>
            </div>
          </details>
        </div>
        <a href="https://plasma.org/business">Business</a>
        <a href="https://plasma.org/network">Network</a>
        <a href="https://plasma.org/company">Company</a>
      </nav>
      <a className="cta" href={isGetAxia ? '#download' : '/get-axia'}>Get the app</a>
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
    <div className="premium">
      <Header />
      {isGetAxia ? <GetAxia /> : <main>
        <section className="hero" data-card-stage aria-labelledby="premium-title">
          <h1 id="premium-title">More for your everyday <span>and your time away</span></h1>
          <p className="intro">
            With Premium, earn up to 2% cashback on eligible purchases and enjoy perks for work and travel.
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
      </main>}
      <Footer download={download}><AxiaBrand /></Footer>
    </div>
  )
}

export default App
