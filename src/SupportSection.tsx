import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import imessage from './assets/icons/imessage.webp'
import whatsapp from './assets/icons/whatsapp.webp'
import telegram from './assets/icons/telegram.webp'
import './SupportSection.css'

const easeOut = [0.22, 1, 0.36, 1] as const

export default function SupportSection() {
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: 0.38 })
  const reducedMotion = useReducedMotion()
  const visible = reducedMotion || inView

  const messageMotion = (delay: number, side: 'sent' | 'received') => ({
    initial: { opacity: 0, y: 18, x: side === 'sent' ? 18 : -18, scale: 0.92 },
    animate: visible
      ? { opacity: 1, y: 0, x: 0, scale: 1 }
      : { opacity: 0, y: 18, x: side === 'sent' ? 18 : -18, scale: 0.92 },
    transition: reducedMotion ? { duration: 0 } : { duration: 0.52, delay, ease: easeOut },
  })

  return (
    <div className="support-shell">
      <section ref={section} id="support" className="support-section" aria-labelledby="support-title">
        <div className="support-copy">
          <h2 id="support-title">A faster way<br />to get help</h2>
          <p>Faster responses from real people, with your requests handled first.</p>
          <ul className="support-channels" aria-label="Messaging apps">
            <li><img src={imessage} alt="iMessage" width="44" height="44" loading="lazy" /></li>
            <li><img src={whatsapp} alt="WhatsApp" width="44" height="44" loading="lazy" /></li>
            <li><img src={telegram} alt="Telegram" width="44" height="44" loading="lazy" /></li>
          </ul>
        </div>

        <div className="support-chat" aria-label="Example conversation with premium support">
          <motion.p className="chat-bubble chat-bubble-sent" {...messageMotion(0.08, 'sent')}>
            My transfer hasn’t arrived. Can you help?
          </motion.p>

          <motion.div
            className="typing-indicator"
            aria-hidden="true"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={visible ? { opacity: [0, 1, 1, 0], y: [10, 0, 0, 0], scale: [0.9, 1, 1, 0.96] } : { opacity: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.9, delay: 0.72, times: [0, 0.18, 0.72, 1] }}
          >
            <i /><i /><i />
          </motion.div>

          <motion.p className="chat-bubble chat-bubble-received chat-reply-one" {...messageMotion(1.58, 'received')}>
            Of course. I’m checking it for you now.
          </motion.p>
          <motion.p className="chat-bubble chat-bubble-received chat-reply-two" {...messageMotion(2.28, 'received')}>
            I’ll help you work out what’s happened.
          </motion.p>
          <motion.time
            className="chat-time"
            dateTime="23:52"
            initial={{ opacity: 0, y: 8 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.35, delay: 2.78 }}
          >
            11:52 PM
          </motion.time>
        </div>
      </section>
    </div>
  )
}
