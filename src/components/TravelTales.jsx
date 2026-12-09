import { useState } from 'react'
import './TravelAccordion.css'

const DESTINATIONS = [
  { slug: 'bali-1', title: 'Bali Part 1', flag: '🇮🇩', date: 'Aug 2024' },
  { slug: 'hongkong-1', title: 'Hong Kong Part 1', flag: '🇭🇰', date: 'Dec 2023' },
  { slug: 'macau-1', title: 'Macau Part 1', flag: '🇲🇴', date: 'Dec 2023' },
  { slug: 'malaysia', title: 'Malaysia', flag: '🇲🇾', date: 'Feb 2024' },
  { slug: 'singapore', title: 'Singapore', flag: '🇸🇬', date: 'Mar 2024' },
  { slug: 'thailand', title: 'Thailand', flag: '🇹🇭', date: 'Mar 2024' },
  { slug: 'hongkong-2', title: 'Hong Kong Part 2', flag: '🇭🇰', date: 'Sep 2024' },
  { slug: 'bali-2', title: 'Bali Part 2', flag: '🇮🇩', date: 'Mar 2025' },
  { slug: 'taiwan', title: 'Taiwan', flag: '🇹🇼', date: 'Jun 2025' },
  { slug: 'vietnam', title: 'Vietnam', flag: '🇻🇳', date: 'Sep 2025' },
]

// Image accordion: a row of slim photo strips; hover, focus or tap one and it opens up
// while the others fold back. On phones the strips stack and open downwards.
export default function TravelTales() {
  const [active, setActive] = useState(0)

  function onKeyDown(e, i) {
    const last = DESTINATIONS.length - 1
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === last ? 0 : i + 1
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? last : i - 1
    if (next === null) return
    e.preventDefault()
    setActive(next)
    e.currentTarget.parentElement.children[next].focus()
  }

  return (
    <section className="pow">
      <div className="wrap">
        <ul className="tacc" aria-label="Travel photos">
          {DESTINATIONS.map((d, i) => {
            const on = i === active
            return (
              <li key={d.slug} className={`tacc__item${on ? ' is-active' : ''}`}>
                <button
                  type="button"
                  className="tacc__btn"
                  aria-expanded={on}
                  aria-label={`${d.title}, ${d.date}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <img
                    src={`/photos/travel/${d.slug}.webp`}
                    alt=""
                    width="800"
                    height="1067"
                    loading={i < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable="false"
                  />
                  <span className="tacc__shade" aria-hidden="true" />
                  <span className="tacc__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tacc__rail" aria-hidden="true">{d.flag} {d.title}</span>
                  <span className="tacc__cap" aria-hidden="true">
                    <span className="tacc__flag">{d.flag}</span>
                    <span className="tacc__title">{d.title}</span>
                    <span className="tacc__date">{d.date}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
