import { useId, useRef, useState } from 'react'
import './VenomButton.css'

// A button that gets taken over by black, gooey "symbiote" liquid.
// Hover: the goo rises through the button, tendrils reach out and the bottom drips.
// Click: an ink splat bursts from the exact spot you clicked.
// Everything is transform/opacity inside one SVG-goo-filtered layer; no idle animation.

// [left %, rise px] tendrils that reach out of the top edge, and [left %, length px] drips below.
const TOP = [[8, 15], [24, 24], [41, 17], [58, 26], [75, 18], [91, 22]]
const BOTTOM = [[14, 22], [32, 30], [51, 20], [67, 32], [86, 24]]
const SPLAT = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1)
  const d = 46 + ((i * 37) % 46)
  return { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.8, s: 0.55 + ((i * 53) % 60) / 100 }
})

export default function VenomButton({ as: Tag = 'a', compact = false, plain = false, children, className = '', onClick, ...rest }) {
  const ref = useRef(null)
  const timer = useRef(0)
  const [splat, setSplat] = useState(null) // {x, y, k}
  const fid = 'venom-goo-' + useId().replace(/:/g, '')

  function handleClick(e) {
    const r = ref.current.getBoundingClientRect()
    setSplat({ x: e.clientX - r.left, y: e.clientY - r.top, k: Date.now() })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSplat(null), 900)
    onClick?.(e)
  }

  return (
    <Tag ref={ref} className={`${plain ? '' : 'btn '}venom${compact ? ' venom--sm' : ''} ${className}${splat ? ' is-splat' : ''}`} onClick={handleClick} {...rest}>
      <svg className="venom__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={fid} x="-20%" y="-60%" width="140%" height="220%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={compact ? 3.6 : 5.5} result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g" />
            <feComposite in="SourceGraphic" in2="g" operator="atop" />
          </filter>
        </defs>
      </svg>

      <span className="venom__goo" aria-hidden="true" style={{ filter: `url(#${fid}) drop-shadow(0 0 ${compact ? 4 : 5}px rgba(167, 139, 250, 0.85))` }}>
        <span className="venom__box">
          <span className="venom__fill" />
          {TOP.map(([l, h], i) => (
            <span key={'t' + i} className="venom__t" style={{ left: `${l}%`, '--h': `${Math.round(h * (compact ? 0.55 : 1))}px`, '--d': `${i * 45}ms` }} />
          ))}
          {BOTTOM.map(([l, h], i) => (
            <span key={'b' + i} className="venom__b" style={{ left: `${l}%`, '--h': `${Math.round(h * (compact ? 0.55 : 1))}px`, '--d': `${i * 55 + 60}ms` }} />
          ))}
          <span className="venom__s venom__s--l" />
          <span className="venom__s venom__s--r" />
          {splat && (
            <span className="venom__splat" key={splat.k} style={{ left: splat.x, top: splat.y }}>
              {SPLAT.map((p, i) => (
                <span key={i} style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, '--sc': p.s }} />
              ))}
            </span>
          )}
        </span>
      </span>

      <span className="venom__label">{children}</span>
    </Tag>
  )
}
