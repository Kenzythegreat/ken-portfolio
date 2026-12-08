import notion from '../assets/logos/notion.svg'
import airtable from '../assets/logos/airtable.svg'
import trello from '../assets/logos/trello.svg'
import wordpress from '../assets/logos/wordpress.svg'
import make from '../assets/logos/make.svg'
import google from '../assets/logos/google.svg'
import calendly from '../assets/logos/calendly.svg'
import zoho from '../assets/logos/zoho.svg'
import ebay from '../assets/logos/ebay.svg'
import whatsapp from '../assets/logos/whatsapp.svg'
import godaddy from '../assets/logos/godaddy.svg'
import cloudflare from '../assets/logos/cloudflare.svg'
import crunchbase from '../assets/logos/crunchbase.svg'
import claude from '../assets/logos/claude.svg'


const ALL_TOOLS = [
  { name: 'Notion', logo: notion },
  { name: 'Smartlead.ai' },
  { name: 'Google', logo: google },
  { name: 'Instantly' },
  { name: 'Cloudflare', logo: cloudflare },
  { name: 'Slack' },
  { name: 'Airtable', logo: airtable },
  { name: 'Front' },
  { name: 'Claude', logo: claude },
  { name: 'HeyReach' },
  { name: 'Zoho', logo: zoho },
  { name: 'Microsoft Teams' },
  { name: 'Calendly', logo: calendly },
  { name: 'Apollo' },
  { name: 'WordPress', logo: wordpress },
  { name: 'Fastmail' },
  { name: 'Trello', logo: trello },
  { name: 'Listkit' },
  { name: 'eBay', logo: ebay },
  { name: 'Monday.com' },
  { name: 'Crunchbase', logo: crunchbase },
  { name: 'Word' },
  { name: 'GoDaddy', logo: godaddy },
  { name: 'Excel' },
  { name: 'Make.com', logo: make },
  { name: 'LinkedIn' },
  { name: 'WhatsApp', logo: whatsapp },
  { name: 'Dynadot' },
  { name: 'ChatGPT' },
  { name: 'Mailreach' },
  { name: 'Microsoft 365' },
  { name: 'Multilogin' },
  { name: 'Million Verifier' },
  { name: 'Smartsheet' },
  { name: 'Instant Data Scraper' },
]

const ROWS = 5
const PER_ROW = Math.ceil(ALL_TOOLS.length / ROWS)

// Deal the tools across the rows; each row drifts sideways forever (alternating direction, slightly
// different speeds) and pauses on hover. Movement is plain CSS transform, so it costs almost nothing.
const LANES = Array.from({ length: ROWS }, (_, r) => ALL_TOOLS.slice(r * PER_ROW, (r + 1) * PER_ROW))
// Six identical copies per row: the row is always much wider than the screen (no blank gaps, even on
// ultra-wide monitors) and it slides by half its width = a whole number of copies, so the loop is seamless.
const COPIES = [0, 1, 2, 3, 4, 5]
// seconds for half a row (~3 copies, roughly 100px per second)
const DURATIONS = [30, 36, 28, 38, 32]

function Chip({ tool }) {
  return (
    <span className="tool-chip">
      {tool.logo && <img src={tool.logo} alt="" width="20" height="20" />}
      {tool.name}
    </span>
  )
}

export default function Tools() {
  return (
    <section id="tools" className="section-pad tools-section" style={{ paddingTop: 0 }}>
      <div className="tools-lanes">
        {LANES.map((lane, r) => (
          <div className="tools-lane" key={r}>
            <div
              className={`tools-lane__row${r % 2 ? ' tools-lane__row--reverse' : ''}`}
              style={{ animationDuration: `${DURATIONS[r]}s` }}
            >
              {COPIES.map((c) => (
                <div className="tools-lane__set" aria-hidden={c ? 'true' : undefined} key={c}>
                  {lane.map((t) => <Chip tool={t} key={t.name} />)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
