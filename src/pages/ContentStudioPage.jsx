import { useEffect } from 'react'
import ContentStudio from '../components/ContentStudio.jsx'
import SoftAurora from '../components/SoftAurora.jsx'

export default function ContentStudioPage() {
  useEffect(() => {
    document.title = 'Content Studio · Ken Curtina'
  }, [])

  return (
    <>
      <section className="page-header">
        <div className="page-header-aurora">
          <SoftAurora
            speed={0.6}
            scale={1.6}
            brightness={0.9}
            color1="#6B4FBB"
            color2="#B33FA1"
            noiseFrequency={2.5}
            noiseAmplitude={2.5}
            bandHeight={0.45}
            bandSpread={0.6}
            octaveDecay={0.08}
            colorSpeed={0.8}
            enableMouseInteraction={true}
            respectReducedMotion={false}
            mouseInfluence={0.2}
          />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow fade-up" style={{ display: 'flex', justifyContent: 'center' }}>Built by Ken Curtina</p>
          <h1 className="page-header__title fade-up" style={{ animationDelay: '0.1s' }}>Content Studio</h1>
          <p className="hero__lede fade-up" style={{ margin: '18px auto 0', animationDelay: '0.2s' }}>
            A content planning tool I built, and how it keeps a brand posting
            consistently.
          </p>
        </div>
      </section>
      <ContentStudio />
    </>
  )
}
