import { homeFaqArticles } from './helpArticles'
import './HomeFaq.css'

export default function HomeFaq() {
  return (
    <section id="faq" className="home-faq" aria-labelledby="home-faq-title">
      <div className="home-faq-layout">
        <h2 id="home-faq-title">A few useful answers</h2>
        <div className="home-faq-items">
          {homeFaqArticles.map(({ question, answer }, index) => (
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
