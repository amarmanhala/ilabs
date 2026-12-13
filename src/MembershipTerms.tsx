import './MembershipTerms.css'

const sections = [
  {
    id: 'membership',
    title: 'About AXIA Premium',
    body: 'AXIA Premium is presented as a membership with purchase rewards and perks for work and travel. The final terms need to identify the membership provider, card issuer, and agreements that apply to the account and card.',
  },
  {
    id: 'eligibility',
    title: 'Membership eligibility',
    body: 'Countries or regions served, age requirements, identity checks, and any account or card approval requirements are pending confirmation.',
  },
  {
    id: 'billing',
    title: 'Fees, renewal, and cancellation',
    body: 'Membership pricing, billing currency and frequency, renewal settings, cancellation steps, and refund rules are pending confirmation.',
  },
  {
    id: 'cashback',
    title: 'Earning cashback',
    body: 'The AXIA Premium preview shows up to 2% cashback on eligible purchases at home and abroad. It also shows rewards on eligible AI subscriptions. The final terms need to define qualifying purchases, exclusions, rates, and any spending thresholds or caps.',
  },
  {
    id: 'reward-payments',
    title: 'Reward payments and adjustments',
    body: 'Reward currency, payout timing, redemption options, and the treatment of refunds, reversals, or disputed purchases are pending confirmation.',
  },
  {
    id: 'perks',
    title: 'Work and travel perks',
    body: 'The final terms need to list available perks, participating providers, geographic restrictions, and any redemption limits or expiry dates.',
  },
  {
    id: 'changes',
    title: 'Changes and support',
    body: 'The effective date, how members will be notified of changes, and where to get help with a membership or rewards issue are pending confirmation.',
  },
]

export default function MembershipTerms() {
  return (
    <main className="membership-terms">
      <title>Membership Terms | AXIA</title>
      <meta name="robots" content="noindex" />
      <div className="terms-heading page-intro">
        <p>AXIA Premium</p>
        <h1>Membership terms</h1>
      </div>
      <div className="terms-layout">
        <nav aria-label="Membership terms contents" className="terms-contents">
          <h2>Contents</h2>
          <ol>
            {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ol>
        </nav>
        <article className="terms-document" aria-label="Draft AXIA membership terms">
          <aside className="terms-note">
            <strong>Draft for review</strong>
            <p>AXIA’s membership rules are still being confirmed. This preview is for reference only.</p>
          </aside>
          {sections.map(({ id, title, body }, index) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{index + 1}. {title}</h2>
              <p>{body}</p>
            </section>
          ))}
        </article>
      </div>
    </main>
  )
}
