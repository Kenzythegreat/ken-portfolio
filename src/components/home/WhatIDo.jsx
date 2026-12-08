import Reveal from '../Reveal.jsx'
import SpotlightCard from '../ui/SpotlightCard.jsx'

const SERVICES = [
  { title: 'Cold email campaigns', detail: 'Smartlead · Instantly · sequences · A/B tests' },
  { title: 'Inbox management', detail: 'Fast, human replies that book calls' },
  { title: 'Deliverability', detail: 'Domains · SPF/DKIM/DMARC · warmup' },
  { title: 'Lead research', detail: 'Sales Navigator · Clay' },
  { title: 'LinkedIn outreach', detail: 'HeyReach · Waalaxy · Sales Navigator' },
  { title: 'AI & automation', detail: 'Claude · Make · Airtable' },
  { title: 'Content & social', detail: 'Content calendars · Canva · Figma' },
  { title: 'Operations support', detail: 'Trackers · SOPs · follow-ups' },
]

export default function WhatIDo() {
  return (
    <section id="services" className="whatido">
      <div className="wrap">
        <Reveal as="div" className="sec-head">
          <h2 className="sec-head__title">What I do</h2>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <Reveal className="svc-wrap" delay={(i % 4) * 80} key={s.title}>
              <SpotlightCard
                className="svc"
                spotlightColor="#8b5cf6"
                intensity={0.2}
                spotlightSize={220}
                borderGlow={0.5}
                style={{ '--spotlight-card-surface': '#14121b', '--spotlight-card-border': 'var(--tile-border)', '--spotlight-card-shadow': 'none' }}
              >
                <h3 className="svc__title">{s.title}</h3>
                <p className="svc__detail">{s.detail}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
