import { useEffect } from 'react'
import TravelHero from '../components/TravelHero.jsx'
import TravelTales from '../components/TravelTales.jsx'
import TravelStickyTitle from '../components/TravelStickyTitle.jsx'

export default function TravelTalesPage() {
  useEffect(() => {
    document.title = 'Travel Tales · Ken Curtina'
  }, [])

  return (
    <>
      <TravelHero />
      <TravelStickyTitle />
      <div className="travel-content">
        <TravelTales />
      </div>
    </>
  )
}
