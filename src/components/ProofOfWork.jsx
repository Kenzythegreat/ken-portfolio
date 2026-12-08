import { useEffect, useRef, useState } from 'react'
import { IMAGES, CAROUSELS, GIFS, VIDEOS, LABELED_IMAGES, TESTIMONIAL_IMAGES } from '../data/proof.js'

// Videos only get a src once they are within ~400px of the viewport, so the page never
// downloads clips nobody has scrolled to.
function LazyVideo({ src, label, ...props }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <video ref={ref} src={near ? `${src}#t=0.1` : undefined} aria-label={label} muted playsInline preload="metadata" {...props} />
}

function Tile({ item, onOpen }) {
  const label =
    item.kind === 'carousel'
      ? `Open carousel: ${item.title}, ${item.slides.length} slides`
      : item.kind === 'video'
        ? 'Open video'
        : `${item.label ? `${item.label}: ` : ''}Open ${item.kind}${item.alt ? `, ${item.alt}` : ''}`

  return (
    <button
      type="button"
      className={`pow-item pow-item--${item.kind} ${item.label ? 'pow-item--labeled' : ''}`}
      onClick={() => onOpen(item)}
      aria-label={label}
    >
      {item.kind === 'video' ? (
        <>
          <LazyVideo src={item.src} label="Video preview" />
          <span className="pow-item__play" aria-hidden="true" />
        </>
      ) : item.kind === 'carousel' && item.cover.isVideo ? (
        <LazyVideo src={item.cover.src} label={item.alt} />
      ) : (
        <img
          src={item.kind === 'carousel' ? item.cover.src : item.thumb}
          alt={item.alt || ''}
          {...(item.kind === 'image' && !item.label ? { width: 224, height: 280 } : null)}
          loading="lazy"
          decoding="async"
        />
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
        <video src={item.src} controls autoPlay playsInline aria-label="Video preview" onClick={stop} />
      ) : slides && slides[index].isVideo ? (
        <video key={index} src={slides[index].src} controls autoPlay loop playsInline onClick={stop} />
      ) : slides ? (
        <img src={slides[index].src} alt={`${item.title}, slide ${index + 1} of ${slides.length}`} onClick={stop} />
      ) : (
        <img src={item.full} alt={item.alt || ''} onClick={stop} />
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
