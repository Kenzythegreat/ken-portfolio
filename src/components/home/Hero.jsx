import { lazy, Suspense, useEffect, useState } from 'react'
import BlurText from '../ui/BlurText.jsx'
import BlurFade from '../ui/BlurFade.jsx'
import VenomButton from '../ui/VenomButton.jsx'
import { BOOK_URL } from '../../data/site.js'

// The shader (ogl) is split into its own chunk so it never blocks first paint.
const SoftAurora = lazy(() => import('../SoftAurora.jsx'))

export default function Hero() {
  // Mount the aurora after first paint so the headline never waits on the WebGL chunk.
  const [aurora, setAurora] = useState(false)
  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 400))
    const cancel = window.cancelIdleCallback || clearTimeout
    const id = idle(() => setAurora(true), { timeout: 1500 })
    return () => cancel(id)
  }, [])

  return (
    <section id="home" className="hero2">
      {/* The ONE looping effect on the homepage: a toned-down, slowly drifting aurora. */}
      <div className="hero2__aurora" aria-hidden="true">
        <div className="hero2__drift">
          {aurora && (
          <Suspense fallback={null}>
            <SoftAurora
              speed={0.35}
              scale={1.6}
              brightness={1.35}
              color1="#8C6FC7"
              color2="#B33FA1"
              noiseFrequency={2.5}
              noiseAmplitude={2.5}
              bandHeight={0.4}
              bandSpread={0.6}
              octaveDecay={0.08}
              colorSpeed={0.6}
              enableMouseInteraction={false}
            />
          </Suspense>
          )}
        </div>
      </div>
      <div className="hero2__vignette" aria-hidden="true" />

      <div className="wrap hero2__content">
        <BlurFade className="greet" duration={0.7} inView={false}>
          <img className="greet__avatar" src="/photos/ken-avatar.webp" alt="" width="34" height="34" />
          <span className="greet__name">Hi, I&rsquo;m Ken</span>
          <span className="greet__divider" aria-hidden="true" />
          <span className="greet__status">
            <span className="greet__dot" aria-hidden="true" />
            Open to work
          </span>
        </BlurFade>

        <BlurText
          as="h1"
          className="hero2__h1"
          text="Your outbound, handled end to end."
          trigger="load"
          delay={90}
          stepDuration={0.4}
          blur={9}
          distance={22}
        />

        <BlurFade className="hero2__script" delay={0.4} duration={0.7} inView={false}>
          a glimpse into my work &amp; personal life
        </BlurFade>

        <BlurFade as="p" className="hero2__sub" delay={0.5} duration={0.7} inView={false}>
          Cold email strategist and inbox manager for B2B teams. I run outbound that turns into booked calls,
          and take the busywork off your plate with AI and automation.
        </BlurFade>

        <BlurFade className="hero2__ctas" delay={0.6} duration={0.7} inView={false}>
          <VenomButton href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn--primary">
            Book a Discovery Call
            <span className="btn__arrow" aria-hidden="true">&#8599;</span>
          </VenomButton>
          <VenomButton href="#proof" className="btn--ghost">See my work</VenomButton>
        </BlurFade>
      </div>
    </section>
  )
}
