import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PillNav from './ui/PillNav.jsx'
import VenomButton from './ui/VenomButton.jsx'
import { BOOK_URL, NAV_ITEMS } from '../data/site.js'

// Adapter so PillNav's <a href> links become client-side router links.
const RouterLink = ({ href, children, ...props }) => (
  <Link to={href} {...props}>{children}</Link>
)

function useNarrow(query = '(max-width: 760px)') {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    on()
    return () => mq.removeEventListener('change', on)
  }, [query])
  return narrow
}

export default function Nav() {
  const { pathname } = useLocation()
  const narrow = useNarrow()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="Ken Curtina, home">
          KEN<span>.</span>
        </Link>

        <div className="site-header__nav">
          <PillNav
            items={NAV_ITEMS}
            activeHref={pathname}
            linkComponent={RouterLink}
            layout="joined"
            size="sm"
            surface="solid"
            barColor="#14121b"
            indicator="pill"
            hoverEffect="glide"
            collapse={narrow ? 'always' : 'never'}
            intro={false}
            ariaLabel="Main"
          />
        </div>

        <VenomButton href={BOOK_URL} target="_blank" rel="noopener noreferrer" plain compact className="site-header__cta">
          Book a Call
        </VenomButton>
      </div>
    </header>
  )
}
