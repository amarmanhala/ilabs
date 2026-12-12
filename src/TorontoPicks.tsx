import { useState } from 'react'
import balzacs from './assets/balzacs.jpg'
import pilot from './assets/pilot.jpg'
import summerhill from './assets/summerhill.webp'
import flowers from './assets/wild-north.jpg'
import './TorontoPicks.css'

const places = [
  {
    name: 'Balzac’s', mark: 'B', category: 'Distillery District café',
    photo: balzacs, url: 'https://balzacs.com/pages/distillery-district',
    detail: 'Stop for a cappuccino in a former pump house on the cobblestone streets of the Distillery District.',
  },
  {
    name: 'Pilot Coffee', mark: 'P', category: 'Ossington café',
    photo: pilot, url: 'https://pilotcoffeeroasters.com/pages/locations',
    detail: 'Try a single-origin espresso on Ossington, then take home a bag of beans from the roastery.',
  },
  {
    name: 'Summerhill Market', mark: 'S', category: 'Groceries',
    photo: summerhill, url: 'https://www.summerhillmarket.com/',
    detail: 'Pick up seasonal produce, a fresh loaf and one of the market’s signature chicken pot pies.',
  },
  {
    name: 'Wild North Flowers', mark: 'W', category: 'Florist',
    photo: flowers, url: 'https://www.wildnorthflowers.com/',
    detail: 'Choose a hand-tied bouquet or let the studio put together an arrangement with the season’s blooms.',
  },
]

export default function TorontoPicks() {
  const [active, setActive] = useState(0)
  const place = places[active]

  return (
    <section id="toronto" aria-labelledby="toronto-title">
      <div className="picks-layout">
        <div className="picks-intro">
          <h2 id="toronto-title">A day out<br />in Toronto.</h2>
          <p>Start with coffee, pick up dinner and bring home flowers. Pay with AXIA along the way.</p>
          <span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Toronto, ON
          </span>
        </div>
        <figure className="picks-feature">
          {places.map(({ photo, name }, i) => (
            <img key={name} src={photo} alt="" loading="lazy" data-active={i === active} />
          ))}
          <figcaption aria-live="polite" aria-atomic="true">
            <h3>{place.name}</h3>
            <p>{place.detail}</p>
          </figcaption>
        </figure>
        <ul className="picks-list">
          {places.map(({ name, mark, category, url }, i) => (
            <li key={name}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                <span aria-hidden="true">{mark}</span>
                <strong>{name}</strong>
                <small>{category}</small>
              </button>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name} website (new tab)`}>↗</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
