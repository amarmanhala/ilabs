import type { ReactNode } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { FaApple, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import './Footer.css'

const groups = {
  Memberships: { Compare: '/pricing', Standard: '/pricing#compare-details', Premium: '/', Platinum: '/pricing#compare-details' },
  Personal: { Explore: '/', 'Stablecoin Card': '/#everyday', Rewards: '/#cashback' },
  Network: { Explorer: 'https://plasmascan.to/' },
  About: { Company: '/company', Careers: '/company#careers' },
  Resources: { 'Help Center': 'https://intercom.help/plasma-6c43763cd799/en', 'Membership Terms': '/membership-terms' },
}

function Downloads() {
  const getAxiaUrl = new URL('/get-axia', window.location.origin).href
  return (
    <div className="footer-downloads" id="download">
      <a href={getAxiaUrl} className="footer-qr" aria-label="Get started with AXIA">
        <QRCodeSVG value={getAxiaUrl} size={140} level="H" marginSize={3} title="Scan to get started with AXIA" />
      </a>
      <a className="store-badge" href="https://apps.apple.com/us/app/plasma-one-stablecoin-card/id6759033493">
        <FaApple aria-hidden="true" />
        <span><small>Download on the</small>App Store</span>
      </a>
      <a className="store-badge" href="https://play.google.com/store/apps/details?id=to.plasma.one.application">
        <svg aria-hidden="true" viewBox="0 0 20 22">
          <path fill="#4285f4" d="M1 1Q0 1 0 3V19Q0 21 1 21L11 11Z" />
          <path fill="#34a853" d="M1 1Q2 0 4 1L14 7 10 11Z" />
          <path fill="#ea4335" d="M1 21Q2 22 4 21L14 15 10 11Z" />
          <path fill="#fbbc04" d="M10 11 14 7 19 10Q20 11 19 12L14 15Z" />
        </svg>
        <span><small>GET IT ON</small>Google Play</span>
      </a>
    </div>
  )
}

export default function Footer({ children }: { children: ReactNode }) {
  return (
    <footer className="site-footer">
      <p className="footer-terms">
        Benefits and cashback are subject to <a href="/membership-terms">terms and eligibility</a>.
        Cashback rates are tiered. Fees may apply.
      </p>
      <div className="footer-layout">
        <Downloads />
        <nav className="footer-links" aria-label="Footer navigation">
          {Object.entries(groups).map(([heading, links]) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>
                {Object.entries(links).map(([label, path]) => (
                  <li key={label}>
                    <a href={path}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="footer-bottom">
          {children}
          <div className="footer-socials">
            <a href="https://www.instagram.com/joinplasma/" aria-label="AXIA on Instagram"><FaInstagram /></a>
            <a href="https://www.linkedin.com/company/plasmafdn/" aria-label="AXIA on LinkedIn"><FaLinkedin /></a>
            <a href="https://x.com/plasma" aria-label="AXIA on X"><FaXTwitter /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
