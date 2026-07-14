import React from 'react'
import Navbar from './components/Navbar'
import HeroScroll from './components/HeroScroll'
import Insights from './components/Insights'
import ProductSection from './components/ProductSection'
import Footer from './components/Footer'
import useSnapScroll from './hooks/useSnapScroll'

function App() {
  // Enable full-page snap scrolling between sections
  useSnapScroll()

  return (
    <div className="relative min-h-screen w-full bg-[#0B0914] text-slate-100 flex flex-col items-center">
      {/* Navigation bar */}
      <Navbar />

      {/* Hero & How It Works (morphing scroll section) */}
      <div data-snap-section className="w-full">
        <HeroScroll />
      </div>

      {/* Insights Section (X-Ray Telemetry Scanner) */}
      <div data-snap-section className="w-full">
        <Insights />
      </div>

      {/* Product Section (Telemetry vs Combat Mode) */}
      <div data-snap-section className="w-full">
        <ProductSection />
      </div>

      {/* Footer & Final CTA (Mascots waving/jumping) */}
      <div data-snap-section className="w-full">
        <Footer />
      </div>
    </div>
  )
}

export default App
