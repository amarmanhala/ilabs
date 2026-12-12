import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import claude from './assets/icons/claude.svg'
import chatgpt from './assets/icons/openai.svg'
import grok from './assets/icons/grok.svg'
import muse from './assets/icons/muse.svg'
import './ToolPayments.css'

const tools = [
  { name: 'Claude', icon: claude },
  { name: 'ChatGPT', icon: chatgpt },
  { name: 'Grok', icon: grok },
  { name: 'Muse', icon: muse },
]

export default function ToolPayments() {
  const [active, setActive] = useState<number | null>(null)
  const reduced = useReducedMotion() && new URLSearchParams(location.search).get('motion') !== 'on'

  return (
    <section id="tools" className="tool-payments" aria-labelledby="tools-title">
      <ul aria-label="AI tools" onPointerLeave={event => {
        if (event.pointerType !== 'touch') setActive(null)
      }} onKeyDown={event => {
        if (event.key === 'Escape') setActive(null)
      }}>
        {tools.map(({ name, icon }, index) => {
          const distance = active === null ? 0 : index - active
          const selected = active === index
          const scale = selected ? 1.46 : Math.abs(distance) === 1 ? 1.16 : 1
          return (
            <li key={name}>
              <button type="button" aria-label={name} aria-pressed={selected}
                onPointerEnter={event => {
                  if (event.pointerType !== 'touch') setActive(index)
                }}
                onFocus={event => {
                  if (event.currentTarget.matches(':focus-visible')) setActive(index)
                }}
                onBlur={() => setActive(current => current === index ? null : current)}
                onClick={event => {
                  event.currentTarget.focus({ preventScroll: true })
                  setActive(index)
                }}>
                <motion.img src={icon} alt="" draggable={false}
                  animate={{ scale, x: Math.sign(distance) * 14 }}
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 410, damping: 27 }} />
                <motion.span aria-hidden="true" initial={false}
                  animate={{ opacity: selected ? 1 : 0, y: selected ? 0 : -5 }}
                  transition={{ duration: reduced ? 0 : .16 }}>
                  {name}
                </motion.span>
              </button>
            </li>
          )
        })}
      </ul>
      <h2 id="tools-title">One card for your<br /> favourite tools</h2>
      <p>Use AXIA to pay for your AI subscriptions. Add your card once in each app for automatic renewals.</p>
    </section>
  )
}
