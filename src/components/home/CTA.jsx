import Reveal from '../Reveal.jsx'
import { BOOK_URL } from '../../data/site.js'
import VenomButton from '../ui/VenomButton.jsx'

export default function CTA() {
  return (
    <section id="book" className="cta2">
      <div className="cta2__glow" aria-hidden="true" />
      <div className="wrap cta2__inner">
        <Reveal as="h2" className="cta2__title">
          If you&rsquo;re looking for someone who treats your business like it&rsquo;s theirs to protect
        </Reveal>
        <Reveal as="p" className="cta2__sub" delay={80}>
          Let&rsquo;s talk. Book a discovery call and I&rsquo;ll show you what I&rsquo;d fix first.
        </Reveal>
        <Reveal delay={160}>
          <VenomButton href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn--primary">
            Book a Discovery Call
            <span className="btn__arrow" aria-hidden="true">&#8599;</span>
          </VenomButton>
        </Reveal>
      </div>
    </section>
  )
}
