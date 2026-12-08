import Reveal from '../Reveal.jsx'
import { COMPANIES } from '../../data/companies.js'

export default function TrustedBy() {
  return (
    <section className="trusted" aria-labelledby="trusted-h">
      <div className="wrap">
        <Reveal as="h2" id="trusted-h" className="trusted__label">Trusted by B2B teams at</Reveal>
        <ul className="trusted__row">
          {COMPANIES.map((c, i) => (
            <Reveal as="li" className="trusted__item" delay={i * 80} key={c.name}>
              <span className="trusted__name">{c.name}</span>
              <span className="trusted__meta">{c.short}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
