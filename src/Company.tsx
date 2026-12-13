import './Company.css'

const values = [
  {
    title: 'Sweat the details',
    description: 'A clear price, a useful notification, a reply that actually answers the question. The small things shape how people feel about using AXIA.',
  },
  {
    title: 'Follow through',
    description: 'Stay close to the work from the first decision through launch. When something breaks, fix it and tell people what changed.',
  },
  {
    title: 'Learn by shipping',
    description: 'Get improvements into people’s hands, listen to how they use them, and let what you learn shape what you build next.',
  },
]

export default function Company() {
  return (
    <main className="company">
      <title>Company and Careers | AXIA</title>
      <section className="company-hero page-intro" aria-labelledby="company-title">
        <h1 id="company-title">Build for the way people<br className="company-hero-break" /> live and spend</h1>
        <p>We’re building AXIA for people who work, travel, and spend across borders. Help us make everyday payments simpler wherever life takes them.</p>
        <a className="cta company-primary" href="#careers">Explore careers</a>
      </section>

      <section className="company-values company-wrap" aria-labelledby="values-title">
        <h2 id="values-title">How we work</h2>
        <ul>
          {values.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="company-team company-wrap" aria-labelledby="team-title">
        <h2 id="team-title">AXIA by Ideating Labs</h2>
        <p>We’re designing a card for everyday spending at home and abroad. We start with moments people already know well, from paying for a subscription to picking up dinner in a new city.</p>
      </section>

      <section id="careers" className="company-careers company-wrap" aria-labelledby="careers-title">
        <h2 id="careers-title">Careers at AXIA</h2>
        <p>Check back here for open roles at Ideating Labs.</p>
      </section>

      <section className="company-product company-wrap" aria-labelledby="product-title">
        <h2 id="product-title">See what we’re building</h2>
        <p>Explore the AXIA card and how it earns rewards on eligible purchases at home and abroad.</p>
        <a className="cta" href="/">Explore AXIA</a>
      </section>
    </main>
  )
}
