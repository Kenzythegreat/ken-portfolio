import { useEffect, useRef } from 'react'

// A particle portrait of Ken that is fixed behind the whole homepage.
// It starts whole at the top, bursts into small particles as the page scrolls,
// and gathers back into the portrait by the bottom of the page.
// Only plain <canvas> 2D: no extra library, and the loop sleeps when nothing is moving.

const SRC = '/photos/home/portrait.webp'
const TONES = 6
// shadow -> highlight (violet to near-white lavender), alpha baked in
const TONE_COLORS = [
  'rgba(109,75,214,0.5)',
  'rgba(130,92,236,0.62)',
  'rgba(158,122,244,0.72)',
  'rgba(189,160,250,0.8)',
  'rgba(212,192,252,0.86)',
  'rgba(232,222,254,0.9)',
]

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
// 0 = whole portrait, 1 = fully scattered. Whole at the top, whole again at the bottom.
const scatterAt = (p) => smooth(0.02, 0.2, p) * (1 - smooth(0.8, 0.98, p))

export default function ParticlePortrait() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -9999, y: -9999 }
    let W = 0
    let H = 0
    let dpr = 1
    let raf = 0
    let running = false
    let disposed = false
    let t0 = performance.now()
    let frameNo = 0
    let P = null // particle store, filled when the image has loaded

    // Coarse "keep clear" grid: cells covered by text, buttons, cards and images.
    // Particles over those cells fade way down so copy stays crisp while the portrait scatters.
    const CELL = 14
    const PAD = 10
    const CLEAR_SEL = 'main h1, main h2, main h3, main h4, main p, main li, main a, main button, main img, main video, .ptile, .stat, .tile'
    let cols = 0
    let rows = 0
    let mask = new Uint8Array(0)
    let clearEls = []
    function collectClear() {
      clearEls = Array.from(document.querySelectorAll(CLEAR_SEL))
    }
    function buildMask() {
      cols = Math.ceil(W / CELL)
      rows = Math.ceil(H / CELL)
      if (mask.length !== cols * rows) mask = new Uint8Array(cols * rows)
      else mask.fill(0)
      for (let k = 0; k < clearEls.length; k++) {
        const r = clearEls[k].getBoundingClientRect()
        if (r.bottom < -PAD || r.top > H + PAD || r.right < 0 || r.left > W || r.width < 2) continue
        const c0 = Math.max(0, Math.floor((r.left - PAD) / CELL))
        const c1 = Math.min(cols - 1, Math.floor((r.right + PAD) / CELL))
        const r0 = Math.max(0, Math.floor((r.top - PAD) / CELL))
        const r1 = Math.min(rows - 1, Math.floor((r.bottom + PAD) / CELL))
        for (let y = r0; y <= r1; y++) mask.fill(1, y * cols + c0, y * cols + c1 + 1)
      }
    }

    const ratio = () => (P ? P.aspect : 0.7)

    function layout() {
      W = window.innerWidth
      H = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      if (!P) return
      const wide = W >= 1000
      const h = Math.min(H * (wide ? 0.88 : 0.7), (W * (wide ? 0.44 : 0.9)) / ratio())
      const w = h * ratio()
      const cx = wide ? W * 0.745 : W * 0.5
      const cy = wide ? H * 0.54 : H * 0.6
      P.cx = cx
      P.cy = cy
      P.pitch = h / P.rows // distance between neighbouring particles
      for (let i = 0; i < P.n; i++) {
        P.hx[i] = cx - w / 2 + P.u[i] * w
        P.hy[i] = cy - h / 2 + P.v[i] * h
      }
      P.alpha = wide ? 0.95 : 0.5
    }

    function build(img) {
      const sw = img.naturalWidth
      const sh = img.naturalHeight
      const off = document.createElement('canvas')
      off.width = sw
      off.height = sh
      const octx = off.getContext('2d', { willReadFrequently: true })
      octx.drawImage(img, 0, 0)
      const data = octx.getImageData(0, 0, sw, sh).data
      const keep = window.innerWidth < 700 ? 0.55 : 1 // fewer particles on phones
      const idx = []
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const o = (y * sw + x) * 4
          if (data[o + 3] < 128) continue
          if (keep < 1 && Math.random() > keep) continue
          idx.push(x, y, o)
        }
      }
      const n = idx.length / 3
      P = {
        n,
        aspect: sw / sh,
        u: new Float32Array(n),
        v: new Float32Array(n),
        hx: new Float32Array(n),
        hy: new Float32Array(n),
        x: new Float32Array(n),
        y: new Float32Array(n),
        ox: new Float32Array(n), // scatter offset from home
        oy: new Float32Array(n),
        delay: new Float32Array(n),
        lag: new Float32Array(n),
        phase: new Float32Array(n),
        clear: new Uint8Array(n),
        size: new Float32Array(n),
        tone: new Uint8Array(n),
        cx: 0,
        cy: 0,
        pitch: 4,
        rows: sh,
        alpha: 1,
        groups: Array.from({ length: TONES }, () => []),
      }
      for (let i = 0; i < n; i++) {
        const px = idx[i * 3]
        const py = idx[i * 3 + 1]
        const o = idx[i * 3 + 2]
        P.u[i] = (px + 0.5) / sw
        P.v[i] = (py + 0.5) / sh
        const lum = (0.3 * data[o] + 0.59 * data[o + 1] + 0.11 * data[o + 2]) / 255
        const tone = clamp(Math.floor(Math.pow(lum, 0.75) * TONES), 0, TONES - 1)
        P.tone[i] = tone
        P.groups[tone].push(i)
        P.size[i] = 0.32 + lum * 0.3
        // Scatter: mostly blown outward from the portrait, the rest anywhere on screen.
        const ang = Math.random() * Math.PI * 2
        const dist = 160 + Math.random() * 760
        P.ox[i] = Math.cos(ang) * dist
        P.oy[i] = Math.sin(ang) * dist * 0.8
        P.delay[i] = Math.random()
        P.lag[i] = 0.05 + Math.random() * 0.1
        P.phase[i] = Math.random() * Math.PI * 2
      }
      layout()
      // Start scattered and assemble on load (static under reduced motion).
      for (let i = 0; i < n; i++) {
        P.x[i] = reduce ? P.hx[i] : P.hx[i] + P.ox[i]
        P.y[i] = reduce ? P.hy[i] : P.hy[i] + P.oy[i]
      }
      start()
    }

    function frame(now) {
      raf = 0
      if (disposed || !P) return
      const t = (now - t0) / 1000
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0
      const s = scatterAt(p)
      let moving = s > 0.003 && s < 0.999 ? true : s >= 0.999 && !reduce
      const R = 130
      const { n, hx, hy, x, y, ox, oy, delay, lag, phase, clear } = P
      if (!clearEls.length || p === 0 || (frameNo++ & 31) === 0) collectClear() // re-scan now and then (content lazy-mounts)
      buildMask()

      for (let i = 0; i < n; i++) {
        // each particle leaves a little later or earlier than its neighbours
        const e = clamp(s * 1.6 - delay[i] * 0.6, 0, 1)
        const k = e * e * (3 - 2 * e)
        let tx = hx[i] + ox[i] * k
        let ty = hy[i] + oy[i] * k
        if (!reduce) {
          if (k > 0.001) {
            const w = Math.sin(t * 0.7 + phase[i])
            tx += w * 14 * k
            ty += Math.cos(t * 0.6 + phase[i] * 1.3) * 14 * k
          }
          // pointer pushes nearby particles away while the portrait is whole
          const dx = tx - mouse.x
          const dy = ty - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < R * R && d2 > 0.01 && k < 0.5) {
            const d = Math.sqrt(d2)
            const push = (1 - d / R) * 38 * (1 - k * 2)
            tx += (dx / d) * push
            ty += (dy / d) * push
          }
        }
        {
          const mc = Math.floor(x[i] / CELL)
          const mr = Math.floor(y[i] / CELL)
          clear[i] = mc >= 0 && mc < cols && mr >= 0 && mr < rows ? mask[mr * cols + mc] : 0
        }
        if (reduce) {
          x[i] = tx
          y[i] = ty
        } else {
          const ax = tx - x[i]
          const ay = ty - y[i]
          x[i] += ax * lag[i] * 1.4
          y[i] += ay * lag[i] * 1.4
          if (!moving && (ax > 0.3 || ax < -0.3 || ay > 0.3 || ay < -0.3)) moving = true
        }
      }

      // draw
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      // the portrait is dimmer when scattered and at the very bottom, where the CTA text sits
      const base = P.alpha * (1 - 0.4 * s) * (1 - 0.35 * smooth(0.9, 1, p))
      const sc = P.pitch
      for (let pass = 0; pass < 2; pass++) {
        ctx.globalAlpha = pass === 0 ? base : base * 0.08
        for (let g = 0; g < TONES; g++) {
          ctx.fillStyle = TONE_COLORS[g]
          const list = P.groups[g]
          for (let j = 0; j < list.length; j++) {
            const i = list[j]
            if (clear[i] !== pass) continue
            const sz = Math.max(1.1, P.size[i] * sc)
            ctx.fillRect(x[i] - sz / 2, y[i] - sz / 2, sz, sz)
          }
        }
      }

      if (moving && !document.hidden) raf = requestAnimationFrame(frame)
      else running = false
    }

    function start() {
      if (running || disposed) return
      running = true
      raf = requestAnimationFrame(frame)
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      start()
    }
    const onLeave = () => {
      mouse.x = mouse.y = -9999
      start()
    }
    const onResize = () => {
      layout()
      start()
    }
    const onVis = () => {
      if (!document.hidden) start()
    }

    window.addEventListener('scroll', start, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }

    layout()
    const img = new Image()
    img.onload = () => !disposed && build(img)
    img.src = SRC

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', start)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="particle-portrait" aria-hidden="true" />
}
