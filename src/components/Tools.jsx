import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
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

gsap.registerPlugin(ScrollTrigger)

const COLUMNS = 7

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

const CENTER_TEXT = 'Stack'

function splitText(text) {
  return text.split('').map((char, i) => (
    <span className="tools-heading__char" key={i}>{char === ' ' ? ' ' : char}</span>
  ))
}

export default function Tools() {
  const headingRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const chars = headingRef.current.querySelectorAll('.tools-heading__char')
        gsap.timeline({
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top bottom',
            end: 'center center+=15%',
            scrub: 1,
          },
        }).from(chars, {
          ease: 'sine.out',
          yPercent: 300,
          autoAlpha: 0,
          stagger: { each: 0.04, from: 'center' },
        })
      }

      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll('.tool-chip')
        const middleColumn = Math.floor(COLUMNS / 2)
        const columns = Array.from({ length: COLUMNS }, () => [])

        items.forEach((item, i) => {
          columns[i % COLUMNS].push(item)
        })

        columns.forEach((columnItems, columnIndex) => {
          const delayFactor = Math.abs(columnIndex - middleColumn) * 0.08
          gsap.timeline({
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top bottom',
              end: 'center center',
              scrub: 1.2,
            },
          }).from(columnItems, {
            yPercent: 140,
            autoAlpha: 0,
            delay: delayFactor,
            ease: 'sine.out',
          })
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="tools" className="section-pad tools-section" style={{ paddingTop: 0 }}>
      <div ref={headingRef} className="tools-heading" aria-hidden="true">
        {splitText(CENTER_TEXT)}
      </div>

      <div ref={gridRef} className="tools-grid">
        {ALL_TOOLS.map((t, i) => (
          <span className="tool-chip tool-chip--grid" key={i}>
            {t.logo && <img src={t.logo} alt="" />}
            {t.name}
          </span>
        ))}
      </div>
    </section>
  )
}
