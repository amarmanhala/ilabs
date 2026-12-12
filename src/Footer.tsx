import type { ReactNode } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { FaApple, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import './Footer.css'

const groups = {
  Memberships: { Compare: '/compare', Standard: '/standard', Premium: '/', Platinum: '/platinum' },
  Personal: {
    Explore: '/personal', 'Global Account': '/global-account', 'Stablecoin Card': '/stablecoin-card',
    Travel: '/travel', Rewards: '/rewards', 'AED Account': '/aed-account',
  },
  Business: { Explore: '/business', 'Early Access': '/business#waitlist' },
  Network: { Overview: '/network', Docs: '/docs/get-started/introduction/start-here', Explorer: 'https://plasmascan.to/' },
  About: { Company: '/company', Blog: '/company/blog', Careers: 'https://jobs.ashbyhq.com/plasma' },
  Resources: {
    'Help Center': 'https://intercom.help/plasma-6c43763cd799/en', 'Learn Center': '/learn',
    Fees: '/legal/fees', Availability: '/legal/availability', Legal: '/legal', 'Brand Kit': '/brand-kit',
  },
}

function Downloads({ download }: { download: string }) {
  return (
    <div className="footer-downloads" id="download">
      <a href={download} className="footer-qr" aria-label="Download AXIA">
        <QRCodeSVG value={download} size={140} level="H" marginSize={3} title="Scan to download AXIA" />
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

export default function Footer({ download, children }: { download: string, children: ReactNode }) {
  return (
    <footer className="site-footer">
      <p className="footer-terms">
        Benefits and cashback are subject to <a href="https://plasma.org/membership-terms">terms and eligibility</a>.
        Cashback rates are tiered. Fees may apply.
      </p>
      <div className="footer-layout">
        <Downloads download={download} />
        <nav className="footer-links" aria-label="Footer navigation">
          {Object.entries(groups).map(([heading, links]) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>
                {Object.entries(links).map(([label, path]) => (
                  <li key={label}>
                    <a href={path !== '/' && path.startsWith('/') ? 'https://plasma.org' + path : path}>{label}</a>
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
