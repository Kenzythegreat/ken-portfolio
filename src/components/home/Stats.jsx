import Reveal from '../Reveal.jsx'
import CountUp from '../ui/CountUp.jsx'

const STATS = [
  { to: 7, suffix: '+', label: 'years supporting US businesses' },
  { to: 4, suffix: '+', label: 'years in cold email & inbox management' },
  { to: 3, suffix: '', label: 'performance awards in 2026 (Hall of Champions ×2, Pod of the Quarter)' },
]

export default function Stats() {
  return (
    <section className="stats" aria-label="Highlights">
      <div className="wrap stats__grid">
        {STATS.map((s, i) => (
          <Reveal className="stat" delay={i * 80} key={s.label}>
            <div className="stat__num">
              <CountUp to={s.to} suffix={s.suffix} duration={1} />
            </div>
            <p className="stat__label">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
