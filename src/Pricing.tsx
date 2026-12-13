import { useLayoutEffect, useRef } from 'react'
import PaymentCard from './PaymentCard'
import './Pricing.css'

const tiers = [
  { name: 'Standard', price: '$0', description: 'For everyday spending',
    card: { label: 'Sage green AXIA card', baseColor: '#729581', stripeContrast: .32, highlightStrength: .24 } },
  { name: 'Premium', price: '$600', description: 'For work and travel',
    card: { label: 'Black steel AXIA card' } },
  { name: 'Platinum', price: '$2,500', description: 'For frequent travellers',
    card: { label: 'Silver AXIA card', baseColor: '#b6b6b9', stripeContrast: .2, highlightStrength: .38 } },
]

const benefits = [
  ['Physical card', '—', 'Included', 'Metal card'],
  ['Virtual cards', '1', '2', '3'],
  ['Cashback on eligible purchases', 'Up to 1%', 'Up to 2%', 'Up to 3%'],
  ['Foreign exchange fees on purchases', '1% markup', '0% on the first $3,000 per month, then 1.5%', '0%'],
  ['Airport lounge access', '—', 'Coming soon', 'Unlimited'],
  ['Travel insurance', '—', '—', 'Included'],
  ['Support', 'Standard', 'Priority', '24/7 direct support'],
]

const questions = [
  ['Is there a free membership?', 'Standard is shown with a $0 annual membership fee in this comparison. Transaction fees and eligibility rules may still apply.'],
  ['What’s the difference between Premium and Platinum?', 'The preview shows different cashback rates, card options, travel benefits, and levels of support. Use the table to compare them side by side.'],
  ['Can I earn cashback when I travel?', 'AXIA Premium is designed to offer up to 2% cashback on eligible purchases at home and abroad.'],
  ['Are airport lounges included?', 'The comparison shows lounge access on Platinum and lists it as coming soon for Premium. Availability is subject to confirmation.'],
  ['When will final pricing be available?', 'Pricing, billing, and eligibility will be confirmed before memberships are offered.'],
]

export default function Pricing() {
  const table = useRef<HTMLTableElement>(null)
  const planHeadings = useRef<HTMLTableRowElement>(null)

  useLayoutEffect(() => {
    const comparison = table.current!
    const headings = planHeadings.current!
    const narrow = matchMedia('(max-width: 710px)')
    let frame = 0

    // On narrow screens the table scrolls sideways, which captures CSS sticky.
    function update() {
      frame = 0
      const headingTop = headings.getBoundingClientRect().top
      const available = comparison.getBoundingClientRect().bottom - headingTop - headings.offsetHeight
      const shift = Math.max(0, Math.min(-headingTop, available))
      headings.style.setProperty('--pricing-heading-shift', `${shift}px`)
    }

    function schedule() {
      if (narrow.matches && !frame) frame = requestAnimationFrame(update)
    }

    const sizes = new ResizeObserver(schedule)
    sizes.observe(comparison)
    sizes.observe(headings)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    narrow.addEventListener('change', schedule)
    if (narrow.matches) update()

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      narrow.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <main className="axia-pricing">
      <title>Pricing | AXIA</title>
      <section className="pricing-hero page-intro" aria-labelledby="pricing-title">
        <h1 id="pricing-title">Find your AXIA membership</h1>
        <p>Compare cards, cashback, travel benefits, and support across three memberships.</p>
        <a className="cta pricing-primary" href="#compare-details">Compare memberships</a>
      </section>

      <section id="compare-details" className="pricing-wrap pricing-comparison" aria-labelledby="comparison-title">
        <h2 id="comparison-title">Compare plans and benefits</h2>
        <p id="pricing-note">Illustrative pricing and benefits. Final details are subject to confirmation.</p>
        <div className="pricing-comparison-panel">
          <div className="pricing-table-scroll" role="region" aria-label="Membership comparison table" tabIndex={0}>
            <table ref={table} aria-label="AXIA membership comparison" aria-describedby="pricing-note">
              <colgroup><col className="pricing-label-column" /><col span={3} /></colgroup>
              <thead>
                <tr className="pricing-card-row" aria-hidden="true">
                  <td />
                  {tiers.map(({ name, card }) => (
                    <td key={name}><div className="pricing-card-preview"><PaymentCard {...card} /></div></td>
                  ))}
                </tr>
                <tr className="pricing-plan-headings" ref={planHeadings}>
                  <th scope="col">Benefits</th>
                  {tiers.map(({ name, price, description }) => (
                    <th scope="col" key={name}>
                      <span className="pricing-tier">{name}</span>
                      <span className="pricing-tier-description">{description}</span>
                      <span className="pricing-rate">{price} <small>/ year</small></span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {benefits.map(([benefit, ...values]) => (
                  <tr key={benefit}>
                    <th scope="row">{benefit}</th>
                    {values.map((value, i) => <td key={tiers[i].name} aria-label={value === '—' ? 'Not included' : undefined}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pricing-scroll-hint">Swipe to see all three plans.</p>
        </div>
      </section>

      <section className="pricing-wrap pricing-faq" aria-labelledby="pricing-faq-title">
        <h2 id="pricing-faq-title">A few things to know</h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <a className="pricing-terms-link" href="/membership-terms">Read the membership terms</a>
        </div>
      </section>

      <section className="pricing-wrap pricing-account" aria-labelledby="pricing-account-title">
        <h2 id="pricing-account-title">Open your free account</h2>
        <p>Start with Standard and explore the other memberships when you’re ready.</p>
        <a className="cta" href="/get-axia">Get started</a>
      </section>
    </main>
  )
}
