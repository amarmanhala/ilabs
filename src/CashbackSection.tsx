import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import apple from './assets/icons/apple.svg'
import amazon from './assets/icons/amazon.svg'
import mcdonalds from './assets/icons/mcdonalds.svg'
import adidas from './assets/icons/adidas.svg'
import uniqlo from './assets/icons/uniqlo.svg'
import './CashbackSection.css'

// Illustrative transactions in cents. Merchant marks from Simple Icons 11.15.0.
const purchases = [
  { name: 'Apple', icon: apple, city: 'Toronto', price: 12900 },
  { name: 'Amazon', icon: amazon, city: 'Seattle', price: 4650 },
  { name: 'McDonald’s', icon: mcdonalds, city: 'Paris', price: 1275 },
  { name: 'adidas', icon: adidas, city: 'Berlin', price: 14500 },
  { name: 'UNIQLO', icon: uniqlo, city: 'Tokyo', price: 8450 },
].map(item => ({ ...item, reward: Math.round(item.price * .02) }))

const money = (cents: number) => '$' + (cents / 100).toFixed(2)

function RollingTotal({ cents }: { cents: number }) {
  const amount = money(cents)
  return (
    <p className="rewards-total">
      <span className="amount-reader">{amount}</span>
      <span className="amount-reel" aria-hidden="true">
        {[...amount].map((character, index) => {
          if (!/\d/.test(character)) return character
          const place = amount.length - index - 1
          return (
            <span className="digit-window" key={place}>
              <AnimatePresence initial={false}>
                <motion.span key={character}
                  initial={{ y: '96%', rotateX: -55, opacity: 0 }}
                  animate={{ y: '0%', rotateX: 0, opacity: 1 }}
                  exit={{ y: '-96%', rotateX: 55, opacity: 0 }}
                  transition={{ delay: .055 * place, duration: .62, ease: [.22, .75, .18, 1] }}>
                  {character}
                </motion.span>
              </AnimatePresence>
            </span>
          )
        })}
      </span>
    </p>
  )
}

export default function CashbackSection() {
  const stack = useRef<HTMLButtonElement>(null)
  const visible = useInView(stack, { amount: .5 })
  const reduced = useReducedMotion() && new URLSearchParams(location.search).get('motion') !== 'on'
  const [expanded, setExpanded] = useState(false)
  const [feed, setFeed] = useState({ index: 0, total: 28642 })

  useEffect(() => {
    if (!visible || expanded || reduced) return
    const timer = window.setInterval(() => {
      setFeed(current => {
        const index = (current.index + 1) % purchases.length
        return { index, total: current.total + purchases[index].reward }
      })
    }, 3200)
    return () => clearInterval(timer)
  }, [visible, expanded, reduced])

  return (
    <section id="cashback" className="cashback" aria-labelledby="cashback-heading">
      <p className="rewards-label"><span aria-hidden="true">+</span> Your rewards</p>
      <RollingTotal cents={feed.total} />
      <motion.button ref={stack} type="button" className="purchase-stack"
        aria-expanded={expanded} aria-label={expanded ? 'Collapse sample purchases' : 'Pause and show all sample purchases'}
        aria-describedby="purchase-details"
        onClick={() => setExpanded(!expanded)}
        initial={false} animate={{ height: expanded ? 475 : 122 }}
        transition={{ duration: reduced ? 0 : .4 }}>
        {purchases.map(({ name, icon, city, price, reward }, i) => {
          const depth = (feed.index - i + purchases.length) % purchases.length
          return (
            <motion.span key={name} className="purchase" aria-hidden={!expanded && depth > 0}
              style={{ zIndex: purchases.length - depth }}
              initial={false}
              animate={{
                y: expanded ? depth * 96 : Math.min(depth, 3) * 19,
                scale: expanded ? 1 : 1 - depth * .055,
                opacity: expanded || depth === 0 ? 1 : depth < 3 ? .88 : 0,
              }}
              transition={reduced ? { duration: 0 } : {
                type: 'spring', stiffness: 245, damping: 23, opacity: { duration: .22 },
              }}>
              <motion.span className="purchase-content" initial={false}
                animate={{ opacity: expanded || depth === 0 ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : .22 }}>
                <span className="merchant"><img src={icon} alt="" /></span>
                <span>{name}<small>{city} · {depth ? depth * 8 + ' min ago' : 'Just now'}</small></span>
                <span className="purchase-price">−{money(price)}<strong>+{money(reward)}</strong></span>
              </motion.span>
            </motion.span>
          )
        })}
      </motion.button>
      <span id="purchase-details" hidden>
        {purchases.map((_, depth) => {
          const item = purchases[(feed.index - depth + purchases.length) % purchases.length]
          return expanded || !depth ? `${item.name}, ${money(item.price)} spent, ${money(item.reward)} earned. ` : ''
        })}
      </span>
      <h2 id="cashback-heading">Small purchases.<br />Growing rewards.</h2>
      <p className="rewards-copy">From a quick lunch to a new pair of sneakers, earn up to 2% back on eligible AXIA purchases.</p>
    </section>
  )
}
