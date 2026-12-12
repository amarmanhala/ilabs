import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import PaymentCard from './PaymentCard'
import wallet from './assets/wallet.jpeg'
import phone from './assets/wallet-phone.png'
import './EverydayCard.css'

function GoogleWallet() {
  return (
    <div className="android-screen" role="img" aria-label="Google Wallet on Android">
      <div className="android-status" aria-hidden="true">
        9:41
        <svg viewBox="0 0 42 12" fill="currentColor">
          <path d="M0 3Q7 -2 14 3L7 11ZM16 11 26 1V11ZM32 2H34V0H38V2H40V11H32Z" />
        </svg>
      </div>
      <div className="google-wallet-title" aria-hidden="true">
        <span className="wallet-mark"><i /><i /><i /></span>
        Google Wallet
      </div>
      <div className="tap-hint" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 9q2 3 0 6m4-9q4 6 0 12m4-14q5 8 0 16m4-18q6 10 0 20" />
        </svg>
        Hold to reader
      </div>
      <span className="wallet-add" aria-hidden="true">＋ Add to Wallet</span>
    </div>
  )
}

export default function EverydayCard() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 27 })
  const returnProgress = useSpring(scrollYProgress, { stiffness: 360, damping: 38 })
  // The faster spring leads only when the card slides back down.
  const cardProgress = useTransform(() => Math.min(progress.get(), returnProgress.get()))
  const lift = useTransform(cardProgress, [0, .32, .5, .69, .91], ['0%', '-29%', '-29%', '-22%', '-3.3%'])
  const opacity = useTransform(progress, [.13, .29, .46, .56], [0, 1, 1, 0])
  const y = useTransform(progress, [.13, .29, .46, .56], [16, 0, 0, 10])
  const pocketY = useTransform(progress, [.48, .69], ['0%', '37%'])
  const pocketOpacity = useTransform(progress, [.49, .66], [1, 0])
  const rotate = useTransform(progress, [.6, .81], [0, -90])
  const scale = useTransform(progress, [.6, .74, .91], [1, 1.09, .656])
  const phoneY = useTransform(progress, [.65, .9], ['24%', '0%'])
  const phoneOpacity = useTransform(progress, [.65, .82], [0, 1])
  const left = useTransform(progress, [.63, .89], ['0%', '-62%'])
  const right = useTransform(progress, [.63, .89], ['0%', '62%'])
  const duplicate = useTransform(progress, [.63, .68], [0, 1])
  const captionOpacity = useTransform(progress, [.79, .94], [0, 1])
  const captionY = useTransform(progress, [.79, .94], [12, 0])
  const pocket = { y: pocketY, opacity: pocketOpacity }

  return (
    <section id="everyday" ref={section} aria-labelledby="everyday-title">
      <div className="everyday-stage">
        <h2 id="everyday-title">The everyday card</h2>
        <div className="wallet">
          <motion.img className="wallet-photo" src={wallet} alt="Blue Apple wallet" style={pocket} />
          {(['apple', 'google'] as const).map(platform => (
            <motion.div key={platform} className={`wallet-device ${platform}`}
              style={platform === 'apple' ? { x: left } : { x: right, opacity: duplicate }}>
              <motion.div className="wallet-phone" style={{ y: phoneY, opacity: phoneOpacity }}>
                {platform === 'apple' ? <img src={phone} alt="Apple Wallet on iPhone" /> : <GoogleWallet />}
              </motion.div>
              <div className="wallet-slot">
                <motion.div className="wallet-card" style={{ y: lift, rotate, scale }}>
                  <PaymentCard />
                </motion.div>
              </div>
            </motion.div>
          ))}
          <motion.img className="wallet-photo wallet-front" src={wallet} alt="" style={pocket} />
        </div>
        <div className="everyday-copy">
          <motion.p style={{ opacity, y }}>One physical card included.</motion.p>
          <motion.p className="wallet-caption" style={{ opacity: captionOpacity, y: captionY }}>
            Add your card to Apple Wallet or Google Wallet.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
