import { useEffect } from 'react'
import ParticlePortrait from '../components/home/ParticlePortrait.jsx'
import Hero from '../components/home/Hero.jsx'
import TrustedBy from '../components/home/TrustedBy.jsx'
import Intro from '../components/home/Intro.jsx'
import ProofPreview from '../components/home/ProofPreview.jsx'
import Stats from '../components/home/Stats.jsx'
import WhatIDo from '../components/home/WhatIDo.jsx'
import Experience from '../components/Experience.jsx'
import CTA from '../components/home/CTA.jsx'
import '../home.css'

export default function Home() {
  useEffect(() => {
    document.title = 'Ken Curtina · Cold email & inbox management for B2B teams'
  }, [])

  return (
    <>
      <div className="grain-bg" aria-hidden="true" />
      <ParticlePortrait />
      <Hero />
      <TrustedBy />
      <Intro />
      <ProofPreview />
      <Stats />
      <WhatIDo />
      <Experience />
      <CTA />
    </>
  )
}
