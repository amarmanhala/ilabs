import { useEffect, useRef, useState } from 'react'
import { scroll, springValue } from 'motion'
import './CurrencySection.css'

const flags = ['EUR', 'GBP', 'CAD', 'BRL', 'MXN', 'COP', 'USD'] as const
const currencies = ['CAD', 'USD', 'GBP', 'EUR', 'BRL', 'COP', 'USDT', 'USDC', 'BTC', 'ETH']
const star = 'M0 -7 1.6 -2.2 6.7 -2.2 2.6 .8 4.1 5.7 0 2.7 -4.1 5.7 -2.6 .8 -6.7 -2.2 -1.6 -2.2Z'

function Coin({ code }: { code: string }) {
  const blue = '#0874d5'
  const red = '#f00046'
  const white = '#f5f5f5'
  const gold = '#ffdb39'
  function design() {
    switch (code) {
      case 'USD': return <>
        <path fill={white} d="M0 0H100V100H0Z" />
        {[0, 26, 52, 78].map(y => <rect key={y} y={y} width="100" height="13" fill={red} />)}
        <path fill={blue} d="M0 0H51V52H0Z" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={star} fill="white" transform={`translate(${8 + i % 3 * 17} ${10 + Math.floor(i / 3) * 16})`} />)}
      </>
      case 'EUR': return <>
        <circle cx="50" cy="50" r="50" fill={blue} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={star} fill={gold} transform={`rotate(${45 * i} 50 50) translate(50 26)`} />)}
      </>
      case 'GBP': return <>
        <circle cx="50" cy="50" r="50" fill={blue} />
        <path d="M0 0L100 100M0 100L100 0" stroke={white} strokeWidth="14" />
        <path d="M0 0L100 100M0 100L100 0" stroke={red} strokeWidth="4" />
        <path d="M50 0V100M0 50H100" stroke={white} strokeWidth="25" />
        <path d="M50 0V100M0 50H100" stroke={red} strokeWidth="13" />
      </>
      case 'CAD': return <>
        <path fill={white} d="M0 0H100V100H0Z" />
        <path fill="#d80621" d="M0 0H25V100H0ZM75 0H100V100H75Z" />
        <path fill="#d80621" d="m50 24 5 11 5-3-2 15 8-7 2 5 7-1-3 9 3 2-16 12 2 5-10-2 1 9h-4l1-9-10 2 2-5-16-12 3-2-3-9 7 1 2-5 8 7-2-15 5 3Z" />
      </>
      case 'BRL': return <>
        <circle cx="50" cy="50" r="50" fill="#80b74e" />
        <path fill={gold} d="M5 50L50 18 95 50 50 82Z" />
        <circle cx="50" cy="50" r="19" fill="#1657b6" />
        <path d="M32 45Q50 42 67 56" stroke="white" strokeWidth="4" fill="none" />
      </>
      case 'COP': return <>
        <path fill={gold} d="M0 0H100V50H0Z" />
        <path fill={blue} d="M0 50H100V75H0Z" />
        <path fill={red} d="M0 75H100V100H0Z" />
      </>
      case 'MXN': return <>
        <path fill="#168966" d="M0 0H34V100H0Z" />
        <path fill={white} d="M34 0H66V100H34Z" />
        <path fill={red} d="M66 0H100V100H66Z" />
        <circle cx="50" cy="50" r="8" fill="#996f36" />
      </>
      case 'ETH': return <>
        <circle cx="50" cy="50" r="50" fill="#7266ec" />
        <path fill="white" d="M50 12L28 53 50 65 72 53ZM28 58L50 89 72 58 50 71Z" />
        <path fill="#bcbaff" d="M50 12V65L72 53Z" />
      </>
      default: return <>
        <circle cx="50" cy="50" r="50" fill={code === 'BTC' ? '#f7931a' : code === 'USDT' ? '#009994' : '#2876cf'} />
        <text x="50" y="73" textAnchor="middle" fontSize="66" fontWeight="700" fill="white">{code === 'BTC' ? '₿' : code === 'USDT' ? '₮' : '$'}</text>
        {code === 'USDC' && <circle cx="50" cy="50" r="37" stroke="white" strokeWidth="5" fill="none" />}
      </>
    }
  }
  return <svg aria-hidden="true" viewBox="0 0 100 100">{design()}</svg>
}

function CoinWheel() {
  const wheel = useRef<HTMLDivElement>(null)
  const [manual, setPosition] = useState(0)
  const [rotation, setRotation] = useState(0)
  const position = manual + rotation
  useEffect(() => {
    const target = wheel.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const turn = springValue<number>(0, { stiffness: 145, damping: 24 })
    const unsubscribe = turn.on('change', value => {
      target.toggleAttribute('data-scrolling', true)
      setRotation(value)
    })
    const settle = turn.on('animationComplete', () => target.removeAttribute('data-scrolling'))
    let stop: (() => void) | undefined
    function track() {
      stop?.()
      if (reduced.matches && new URLSearchParams(location.search).get('motion') !== 'on') {
        turn.jump(0)
        target.removeAttribute('data-scrolling')
        return
      }
      stop = scroll(progress => turn.set(-2 * (1 - progress)), {
        target, offset: ['start end', 'end 0.8'],
      })
    }
    track()
    reduced.addEventListener('change', track)
    return () => {
      reduced.removeEventListener('change', track)
      stop?.()
      unsubscribe()
      settle()
      turn.destroy()
    }
  }, [])
  const drag = useRef<{ x: number, start: number } | null>(null)
  const active = ((Math.round(position) % flags.length) + flags.length) % flags.length
  return (
    <div ref={wheel} className="coin-wheel" role="slider" tabIndex={0} aria-label="Rotate currency coins"
      aria-valuemin={1} aria-valuemax={flags.length} aria-valuenow={active + 1} aria-valuetext={flags[active]}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { x: event.clientX, start: manual }
      }}
      onPointerMove={event => {
        if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
        setPosition(drag.current.start + (drag.current.x - event.clientX) / (event.currentTarget.clientWidth * .31))
      }}
      onLostPointerCapture={() => {
        drag.current = null
        setPosition(Math.round)
      }}
      onKeyDown={event => {
        const steps: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -active, End: flags.length - 1 - active }
        if (!(event.key in steps)) return
        event.preventDefault()
        setPosition(Math.round(manual) + steps[event.key])
      }}>
      {flags.map((code, i) => {
        const angle = (i - position) * 2 * Math.PI / flags.length - .26
        const depth = (1 + Math.cos(angle)) / 2
        return <div key={code} className="flag-coin" style={{
          left: 50 + 37 * Math.sin(angle) + '%',
          top: 50 + 19 * Math.sin(angle * 2) + '%',
          zIndex: Math.round(depth * 100),
          transform: `translate(-50%, -50%) rotate(${-26 * Math.sin(angle)}deg) scale(${.73 + depth * .27}) scaleX(${.9 + .1 * depth})`,
          filter: `blur(${Math.max(0, .64 - depth) * 8}px)`,
        }}><Coin code={code} /></div>
      })}
    </div>
  )
}

export default function CurrencySection() {
  return (
    <section className="currencies" aria-labelledby="currency-heading">
      <div className="currency-visual">
        <CoinWheel />
        <p>Cash and digital currencies</p>
        <ul>{currencies.map(code => <li key={code}><Coin code={code} />{code}</li>)}</ul>
        <p>And more</p>
      </div>
      <div className="currency-copy">
        <h2 id="currency-heading">One card, wherever you land</h2>
        <p>Transfer money from your local bank, keep it in dollars, and pay with AXIA wherever your trip takes you.</p>
      </div>
    </section>
  )
}
