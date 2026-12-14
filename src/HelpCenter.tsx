import { useState } from 'react'
import { FiArrowLeft, FiArrowUpRight, FiBookOpen, FiChevronRight, FiCreditCard, FiGift, FiLayers, FiSearch } from 'react-icons/fi'
import { helpArticles, homeFaqArticles } from './helpArticles'
import './HelpCenter.css'

const topics = [
  { id: 'getting-started', name: 'Getting started', description: 'Try the AXIA card application and see what happens at each step.', icon: FiBookOpen },
  { id: 'cards', name: 'Cards and spending', description: 'Use your AXIA card at home, abroad, and with a digital wallet.', icon: FiCreditCard },
  { id: 'rewards', name: 'Cashback and rewards', description: 'Find out how eligible purchases and AI subscriptions earn rewards.', icon: FiGift },
  { id: 'memberships', name: 'Memberships', description: 'Compare Standard, Premium, and Platinum and find the membership terms.', icon: FiLayers },
]

function ArticleLinks({ articles }: { articles: typeof helpArticles }) {
  return (
    <ul className="help-article-links">
      {articles.map(({ slug, question }) => (
        <li key={slug}><a href={`/help/${slug}`}>{question}<FiChevronRight aria-hidden="true" /></a></li>
      ))}
    </ul>
  )
}

export default function HelpCenter() {
  const [query, setQuery] = useState('')
  const slug = location.pathname.split('/')[2]
  const article = helpArticles.find(item => item.slug === slug)
  const topicId = new URLSearchParams(location.search).get('topic')
  const topic = topics.find(item => item.id === (article?.topic ?? topicId))
  const words = query.toLowerCase().match(/[a-z0-9]+/g) ?? []
  const searching = words.length > 0
  const matches = helpArticles.filter(item => {
    const searchable = `${item.question} ${item.keywords} ${topics.find(group => group.id === item.topic)?.name}`.toLowerCase()
    return (!topic || item.topic === topic.id) && words.every(word => searchable.includes(word))
  })
  const isLanding = !slug && !topic

  return (
    <main className="help-center" id="main-content">
      <title>{article ? `${article.question} | AXIA Help Center` : 'Help Center | AXIA'}</title>
      <section className={`help-hero${slug ? ' help-hero-article' : ''}`} aria-labelledby="help-title">
        <div className="help-wrap">
          {(slug || topic) && <a className="help-back" href="/help"><FiArrowLeft aria-hidden="true" /> Help Center</a>}
          <div className="page-intro">
            <h1 id="help-title">{slug ? (article?.question ?? 'Article unavailable') : (topic?.name ?? 'How can we help?')}</h1>
            {isLanding && <p>Find answers about your AXIA card, rewards, and membership.</p>}
          </div>
          {!slug && (
            <div className="help-search" role="search">
              <FiSearch aria-hidden="true" />
              <input type="search" aria-label={topic ? `Search ${topic.name}` : 'Search help articles'} placeholder="Search help articles" value={query} onChange={event => setQuery(event.target.value)} />
            </div>
          )}
        </div>
      </section>
      <div className="header-tone-boundary help-tone-boundary" aria-hidden="true" />
      <div className="help-wrap help-content">
        {slug ? (
          article ? (
            <article className="help-answer">
              {topic && <a className="help-topic-link" href={`/help?topic=${topic.id}`}>{topic.name}</a>}
              <p>{article.answer}</p>
            </article>
          ) : <p className="help-answer">Browse the <a href="/help">Help Center</a> to find the guide you need.</p>
        ) : (
          <>
            <section className="help-questions" aria-labelledby="help-questions-title">
              <h2 id="help-questions-title">{searching ? 'Search results' : topic ? 'Articles' : 'Popular questions'}</h2>
              <p className="help-results-summary" role="status">
                {searching && (matches.length ? `${matches.length} ${matches.length === 1 ? 'article' : 'articles'} found.` : 'No articles found. Try a different search term.')}
              </p>
              {!searching && !topic ? <ArticleLinks articles={homeFaqArticles} /> : <ArticleLinks articles={matches} />}
            </section>
            {isLanding && !searching && (
              <section className="help-topics" aria-labelledby="help-topics-title">
                <h2 id="help-topics-title">Browse by topic</h2>
                <ul>
                  {topics.map(({ id, name, description, icon: Icon }) => (
                    <li key={id}>
                      <a href={`/help?topic=${id}`}>
                        <span className="help-topic-icon"><Icon aria-hidden="true" /></span>
                        <div><h3>{name}</h3><p>{description}</p></div>
                        <FiArrowUpRight className="help-topic-arrow" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  )
}
