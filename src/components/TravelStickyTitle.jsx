import { useEffect, useState } from 'react'

// The big hero card scrolls under the photos, so once it is covered a compact
// "Travel Tales" pill takes over and stays under the header the whole way down.
export default function TravelStickyTitle() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Show the pill as soon as the photo section starts covering the hero card.
    const check = () => {
      const card = document.querySelector('.travel-hero-card')
      const content = document.querySelector('.travel-content')
      if (!card || !content) return
      setShow(content.getBoundingClientRect().top < card.getBoundingClientRect().bottom - 8)
    }
    const raf = requestAnimationFrame(check) // after the page has laid out
    const t = setTimeout(check, 600) // and again once images and fonts settle
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  return (
    <div className={`travel-pill${show ? ' is-on' : ''}`} aria-hidden="true">
      <span className="travel-pill__eyebrow">Ken Curtina</span>
      <span className="travel-pill__title">Travel Tales</span>
    </div>
  )
}
