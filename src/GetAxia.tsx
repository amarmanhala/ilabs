import PaymentCard from './PaymentCard'
import { useState } from 'react'
import CardApplication from './CardApplication'
import './GetAxia.css'

export default function GetAxia() {
  const [applying, setApplying] = useState(false)
  return (
    <main className="get-axia page-intro">
      <title>Get AXIA | Ideating Labs</title>
      <h1>Open an account<br />in minutes</h1>
      <p>Start with a free account. Choose the membership that fits your life.</p>
      <button className="cta" type="button" aria-haspopup="dialog" onClick={() => setApplying(true)}>Get started</button>
      {applying && <CardApplication onClose={() => setApplying(false)} />}
      <div className="axia-fan" role="img" aria-label="AXIA cards in black steel, sage and silver">
        <PaymentCard />
        <PaymentCard baseColor="#729581" stripeContrast={.32} highlightStrength={.24} />
        <PaymentCard baseColor="#b6b6b9" stripeContrast={.2} highlightStrength={.38} />
      </div>
    </main>
  )
}
