import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import SpotlightCard from '../ui/SpotlightCard.jsx'
import useInViewOnce from '../../hooks/useInViewOnce.js'
import { IMAGES, CAROUSELS, GIFS } from '../../data/proof.js'

// Six favourites. Images are 720x900 WebP copies of the full-resolution posters (4:5, so the
// whole design shows, nothing is side-cropped).
const TILES = [
  { src: '/photos/home/proof-1.webp', alt: 'Intent Signals Beat Sender Reputation', brand: 'Cymate', type: 'Deliverability post' },
  { src: '/photos/home/proof-2.webp', alt: 'Describe your outbound in one word', brand: 'Cymate', type: 'Engagement post' },
  { src: '/photos/home/proof-3.webp', alt: 'Stop Obsessing Over Reply Rate', brand: 'Cymate', type: 'Strategy post' },
  { src: '/photos/home/proof-4.webp', alt: 'Build a place where people feel seen and welcomed', brand: 'Veery', type: 'Founder POV' },
  { src: '/photos/home/proof-5.webp', alt: 'Big news: Cymate named an Agency Workplaces Workplace Award 2026 winner', brand: 'Cymate', type: 'Announcement' },
  { src: '/photos/home/proof-6.webp', alt: "Your domain isn't the biggest problem", brand: 'Cymate', type: 'Infrastructure post' },
]

const COL = [
  { '--ry': '32deg', '--dx': '-6%' },
  { '--ry': '0deg', '--dy': '4%' },
  { '--ry': '-32deg', '--dx': '6%' },
]

export default function ProofPreview() {
  const [ref, seen] = useInViewOnce(0.2)

  return (
    <section id="proof" className="proof2">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h2 className="sec-head__title">Proof of Work</h2>
          <p className="sec-head__sub">
            A few favourites from the social content I&rsquo;ve designed for B2B brands. Everything else lives on
            the Proof of Work page.
          </p>
        </Reveal>

        <div ref={ref} className={`pgrid${seen ? ' is-in' : ''}`}>
          {TILES.map((t, i) => (
            <div
              className="ptile"
              key={t.src}
              style={{
                ...COL[i % 3],
                ...(i >= 3 ? { '--dy': '12%' } : null),
                '--d': `${i * 0.08}s`,
              }}
            >
              <SpotlightCard
                className="ptile__card"
                spotlightColor="#8b5cf6"
                intensity={0.2}
                spotlightSize={320}
                borderGlow={0.5}
                style={{ '--spotlight-card-surface': '#14121b', '--spotlight-card-border': 'var(--tile-border)', '--spotlight-card-shadow': 'none' }}
              >
                <Link to="/proof-of-work" className="ptile__link" aria-label={`${t.alt} (${t.brand}, ${t.type}), see all proof of work`}>
                  <img src={t.src} alt={t.alt} width="720" height="900" loading="lazy" decoding="async" />
                  <span className="ptile__cap">
                    <span className="ptile__brand">{t.brand}</span>
                    <span className="ptile__type">{t.type}</span>
                  </span>
                </Link>
              </SpotlightCard>
            </div>
          ))}
        </div>

        <Reveal as="div" className="proof2__more">
          <p>
            Plus {IMAGES.length} posters, {CAROUSELS.length} carousels, {GIFS.length} animated GIFs, campaign
            dashboards and client reviews.
          </p>
          <Link to="/proof-of-work" className="btn btn--ghost">See all proof of work &rarr;</Link>
        </Reveal>
      </div>
    </section>
  )
}
