import { useEffect, useState } from 'react'

const FILES = [
  '2nd Post IG',
  '4th of July New',
  'Bad Domain',
  'Dayo Feedback from Raylu',
  'First Slide',
  'GTM Strat',
  'July 10 2026 - IG Post',
  'July 10 26 - LinkedIn Post',
  'July 6 2026',
  'July 9 2026 - IG Post',
  'Kelly at Arbor',
  'A reply is not a win yet',
  'Alessandro Feedback',
  'Fresh Angles Beat Bigger List LinkedIn Post',
  'July 13 2026 IG Post',
  'July 15 2026 IG Post',
  'July 17 IG POST NEW',
  "Your Domain isn't the biggest Problem",
  'CymatexAgency Neww',
  'Same List',
  'Segment Once',
  'Strategy',
  'Warm Domain New',
]

// Posters saved as .webp (smaller files) in public/photos, thumbnails in public/photos/thumbs.
const WEBP_FILES = [
  'Veery 01 Beyond the office lease',
  'Veery 02 Before building anything',
  'Veery 03 Six things Office Memory knows',
  'Veery 04 Our AI doesnt give generic answers',
  'Veery 05 Build a place where people feel seen',
  'Veery 06 Software not staffing',
  'Veery 07 Office management isnt a service',
  'Veery 08 Coffee machine breaks three times',
  'Veery 09 Return to office isnt a trend',
  'Veery 10 Every vendor sends a photo',
  'Veery 11 The perfect office manager',
  'Veery 12 We build the memory',
  'Veery 13 We were never curating snacks',
  'Veery 14 Not how fast how right',
  'Veery 15 Signed Thursday ready by Sunday',
  'Veery 16 Before I built the AI',
  'Veery 17 Employees get the experience',
  'Veery 18 Let AI remember let people host',
  'Veery 19 I thought Veery was a person',
  'Veery 20 Hospitality isnt just a service',
  'Cymate 01 Why would I deceive you',
  'Cymate 02 Describe your outbound in one word',
  'Cymate 03 Follow-up spec 0002',
  'Ignite 01 3 days 75 teams 10 finalists',
  'Ignite 02 Black Friday GTM edition',
  'Ignite 03 7 days to go',
  'Cymate 04 Why us',
]

const IMAGES = [
  ...FILES.map((name) => ({
    kind: 'image',
    thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
    full: `/photos/${encodeURIComponent(name)}.png`,
  })),
  ...WEBP_FILES.map((name) => ({
    kind: 'image',
    thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
    full: `/photos/${encodeURIComponent(name)}.webp`,
  })),
]

const LABELED_FILES = [
  { name: 'proof', label: 'Inbox Management' },
  { name: 'proof 1', label: 'Lead Generation' },
  { name: 'proof 2', label: 'Email Infrastructure' },
  { name: 'proof 3', label: 'Email Infrastructure' },
  { name: 'proof 4', label: 'Campaign Management' },
  { name: 'proof 5', label: 'General VA Support' },
]

const LABELED_IMAGES = LABELED_FILES.map(({ name, label }) => ({
  kind: 'image',
  thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
  full: `/photos/${encodeURIComponent(name)}.png`,
  label,
}))

const TESTIMONIAL_FILES = ['testimonial 1', 'testimonial 2', 'testimonial 3', 'Testimonial']

const TESTIMONIAL_IMAGES = TESTIMONIAL_FILES.map((name) => ({
  kind: 'image',
  thumb: `/photos/thumbs/${encodeURIComponent(name)}.jpg`,
  full: `/photos/${encodeURIComponent(name)}.png`,
}))

// Files dropped into src/assets/proof/* are picked up automatically (see the README there).
const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true })

const gifModules = import.meta.glob('../assets/proof/gifs/*.{gif,GIF,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const GIFS = Object.keys(gifModules)
  .sort(byName)
  .map((path) => ({ kind: 'gif', thumb: gifModules[path], full: gifModules[path] }))

const videoModules = import.meta.glob('../assets/proof/videos/*.{mp4,MP4,webm,mov,MOV}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const VIDEOS = Object.keys(videoModules)
  .sort(byName)
  .map((path) => ({ kind: 'video', src: videoModules[path] }))

// A carousel's slides can be images or short video clips (or a mix).
const carouselModules = import.meta.glob(
  '../assets/proof/carousels/*/*.{png,PNG,jpg,JPG,jpeg,webp,mp4,MP4,webm,mov,MOV}',
  { eager: true, query: '?url', import: 'default' },
)
const isVideoPath = (path) => /\.(mp4|webm|mov)$/i.test(path)
const CAROUSELS = (() => {
  const groups = {}
  Object.keys(carouselModules)
    .sort(byName)
    .forEach((path) => {
      const folder = path.split('/').slice(-2, -1)[0]
      ;(groups[folder] ||= []).push({ src: carouselModules[path], isVideo: isVideoPath(path) })
    })
  return Object.entries(groups)
    .sort(([a], [b]) => byName(a, b))
    .map(([folder, slides]) => ({
      kind: 'carousel',
      title: folder.replace(/[-_]+/g, ' '),
      slides,
      cover: slides[0],
    }))
})()

function Tile({ item, onOpen }) {
  return (
    <button
      type="button"
      className={`pow-item pow-item--${item.kind} ${item.label ? 'pow-item--labeled' : ''}`}
      onClick={() => onOpen(item)}
      aria-label={item.kind === 'carousel' ? `Open carousel: ${item.title}` : `Open ${item.kind}`}
    >
      {item.kind === 'video' ? (
        <>
          <video src={`${item.src}#t=0.1`} muted playsInline preload="metadata" />
          <span className="pow-item__play" aria-hidden="true" />
        </>
      ) : item.kind === 'carousel' && item.cover.isVideo ? (
        <video src={`${item.cover.src}#t=0.1`} muted playsInline preload="metadata" />
      ) : (
        <img src={item.kind === 'carousel' ? item.cover.src : item.thumb} alt="" loading="lazy" />
      )}
      {item.kind === 'carousel' && (
        <span className="pow-item__badge">{item.slides.length} slides</span>
      )}
      {item.label && <span className="pow-item__label">{item.label}</span>}
    </button>
  )
}

// How long each tile spends on screen when a section is split across several rows.
const SECONDS_PER_TILE = 3

function MarqueeRow({ items, onOpen, reverse, duration }) {
  return (
    <div className="pow-track">
      <div
        className={`pow-row ${reverse ? 'pow-row--reverse' : ''}`}
        style={duration ? { animationDuration: `${duration}s` } : undefined}
      >
        {[...items, ...items].map((item, i) => (
          <Tile item={item} onOpen={onOpen} key={i} />
        ))}
      </div>
    </div>
  )
}

// rows > 1 deals the items across several scrolling rows (alternating direction) so
// visitors see more at once and every item comes round sooner. expandable adds a
// "View all" button that lays everything out in a grid.
function Section({ label, items, onOpen, reverse, first, marquee = items.length >= 6, rows = 1, expandable = false }) {
  const [showAll, setShowAll] = useState(false)
  if (!items.length) return null

  const lanes = Array.from({ length: rows }, (_, r) => items.filter((_, i) => i % rows === r))

  return (
    <>
      <p
        className="eyebrow"
        style={{ justifyContent: 'center', display: 'flex', margin: first ? '0 0 24px' : '40px 0 24px' }}
      >
        {label}
      </p>
      {expandable && showAll ? (
        <div className="pow-grid">
          {items.map((item, i) => (
            <Tile item={item} onOpen={onOpen} key={i} />
          ))}
        </div>
      ) : marquee ? (
        lanes.map((lane, r) => (
          <MarqueeRow
            key={r}
            items={lane}
            onOpen={onOpen}
            reverse={rows > 1 ? r % 2 === 1 : reverse}
            duration={rows > 1 ? lane.length * SECONDS_PER_TILE : undefined}
          />
        ))
      ) : (
        <div className="pow-static">
          {items.map((item, i) => (
            <Tile item={item} onOpen={onOpen} key={i} />
          ))}
        </div>
      )}
      {expandable && (
        <div className="pow-toggle">
          <button type="button" className="btn btn--ghost" onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Back to scrolling rows' : `View all ${items.length}`}
          </button>
        </div>
      )}
    </>
  )
}

function Lightbox({ item, onClose }) {
  const [index, setIndex] = useState(0)
  const [touchX, setTouchX] = useState(null)
  const slides = item.kind === 'carousel' ? item.slides : null

  const go = (step) => setIndex((i) => (i + step + slides.length) % slides.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (!slides) return
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % slides.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + slides.length) % slides.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slides, onClose])

  const stop = (e) => e.stopPropagation()

  return (
    <div
      className="pow-lightbox"
      onClick={onClose}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (!slides || touchX === null) return
        const dx = e.changedTouches[0].clientX - touchX
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        setTouchX(null)
      }}
    >
      <button type="button" className="pow-lightbox__close" onClick={onClose} aria-label="Close preview">&times;</button>

      {item.kind === 'video' ? (
        <video src={item.src} controls autoPlay playsInline onClick={stop} />
      ) : slides && slides[index].isVideo ? (
        <video key={index} src={slides[index].src} controls autoPlay loop playsInline onClick={stop} />
      ) : slides ? (
        <img src={slides[index].src} alt={`${item.title}, slide ${index + 1} of ${slides.length}`} onClick={stop} />
      ) : (
        <img src={item.full} alt="" onClick={stop} />
      )}

      {slides && slides.length > 1 && (
        <>
          <button type="button" className="pow-lightbox__nav pow-lightbox__nav--prev" onClick={(e) => { stop(e); go(-1) }} aria-label="Previous slide">&#8249;</button>
          <button type="button" className="pow-lightbox__nav pow-lightbox__nav--next" onClick={(e) => { stop(e); go(1) }} aria-label="Next slide">&#8250;</button>
          <div className="pow-lightbox__count" onClick={stop}>
            {item.title} &middot; {index + 1} / {slides.length}
          </div>
        </>
      )}
    </div>
  )
}

export default function ProofOfWork() {
  const [active, setActive] = useState(null)

  return (
    <section className="pow">
      <Section first label="Static Posters" items={IMAGES} onOpen={setActive} rows={3} expandable />
      <Section label="Carousels" items={CAROUSELS} onOpen={setActive} />
      <Section label="GIFs" items={GIFS} onOpen={setActive} />
      <Section label="Videos" items={VIDEOS} onOpen={setActive} />
      <Section label="By the Numbers" items={LABELED_IMAGES} onOpen={setActive} reverse />
      <Section label="Feedback From Clients" items={TESTIMONIAL_IMAGES} onOpen={setActive} marquee />

      {active && <Lightbox item={active} onClose={() => setActive(null)} />}
    </section>
  )
}
