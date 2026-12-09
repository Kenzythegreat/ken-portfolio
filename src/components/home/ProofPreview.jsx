import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import SpotlightCard from '../ui/SpotlightCard.jsx'
import VenomButton from '../ui/VenomButton.jsx'
import useInViewOnce from '../../hooks/useInViewOnce.js'
import { IMAGES, CAROUSELS, GIFS } from '../../data/proof.js'

// Six favourites. Images are 720x900 WebP copies of the full-resolution posters (4:5, so the
// whole design shows, nothing is side-cropped). GIF tiles are animated WebP so they move; carousel tiles use a still.
const TILES = [
  { src: '/photos/home/fav-1.webp', alt: 'Why did this one get a reply? Carousel cover', brand: 'Cymate', type: 'Carousel' },
  { src: '/photos/home/fav-2.webp', alt: 'Not how fast. How right. Then how far.', brand: 'Veery', type: 'Founder POV' },
  { src: '/photos/home/fav-3-anim.webp', alt: 'Three channels. One mix.', brand: 'Cymate', type: 'Animated GIF' },
  { src: '/photos/home/fav-4.webp', alt: "Everyone's talking about Peter Parker's getting Brand New Day", brand: 'Cymate', type: 'Carousel' },
  { src: '/photos/home/fav-5.webp', alt: 'Cymate follow-up, spec 0002: a new reason to reply, days later', brand: 'Cymate', type: 'Follow-up post' },
  { src: '/photos/home/fav-6.webp', alt: 'Why would I deceive you? Every sketchy outbound pitch', brand: 'Cymate', type: 'Trust post' },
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
          <VenomButton as={Link} to="/proof-of-work" className="btn--ghost">See all proof of work &rarr;</VenomButton>
        </Reveal>
      </div>
    </section>
  )
}
