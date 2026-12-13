import './HomeFaq.css'

const questions = [
  {
    question: 'Where can I use my AXIA card?',
    answer: <>AXIA is designed for everyday spending at home and abroad. Use it for purchases on a trip, at your favourite local shops, or online.</>,
  },
  {
    question: 'How does cashback work?',
    answer: <>AXIA Premium offers up to 2% cashback on eligible purchases at home and abroad, including eligible AI subscriptions. See the <a href="/membership-terms">membership terms</a> for the current preview of rewards and eligibility.</>,
  },
  {
    question: 'Can I add my card to Apple Wallet or Google Wallet?',
    answer: <>The AXIA card preview shows how your card would look in Apple Wallet on iPhone and Google Wallet on Android.</>,
  },
  {
    question: 'Does Premium include a physical card?',
    answer: <>One physical card is included in the Premium plan preview. You can <a href="/pricing#compare-details">compare card options</a> across all three plans.</>,
  },
  {
    question: 'What memberships are available?',
    answer: <>The AXIA preview has three tiers: Standard, Premium, and Platinum. The <a href="/pricing">Pricing page</a> shows the proposed benefits and annual fees for each tier.</>,
  },
  {
    question: 'How do I get started?',
    answer: <>Go to <a href="/get-axia">Get AXIA</a> and choose Get started to try the application. Use sample details for the demo.</>,
  },
]

export default function HomeFaq() {
  return (
    <section id="faq" className="home-faq" aria-labelledby="home-faq-title">
      <div className="home-faq-layout">
        <h2 id="home-faq-title">A few useful answers</h2>
        <div className="home-faq-items">
          {questions.map(({ question, answer }, index) => (
            <details key={question} name="axia-home-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
