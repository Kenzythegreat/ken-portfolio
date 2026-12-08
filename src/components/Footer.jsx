import { Link } from 'react-router-dom'
import { LINKEDIN_URL, BOOK_URL, NAV_ITEMS } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <Link to="/" className="site-header__logo" aria-label="Ken Curtina, home">KEN<span>.</span></Link>
        <nav className="footer__nav" aria-label="Footer">
          {NAV_ITEMS.map((n) => (
            <Link key={n.href} to={n.href}>{n.label}</Link>
          ))}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">Book a Call</a>
        </nav>
        <span className="footer__copy">© 2026 Ken Curtina</span>
      </div>
    </footer>
  )
}
