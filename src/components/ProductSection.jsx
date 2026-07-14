import React from 'react'
import ProductDisplay from './ProductDisplay'

export default function ProductSection() {
  return (
    <section 
      id="product" 
      className="relative min-h-screen w-full flex items-center justify-center py-20 px-6 bg-[#0B0914] overflow-hidden"
    >
      {/* Decorative colored glow blobs in background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute top-[40%] right-[-10%] w-[35%] aspect-square rounded-full bg-twny-blue/10 blur-[120px]" />
        <div className="absolute top-[10%] left-[-10%] w-[35%] aspect-square rounded-full bg-twny-purple/10 blur-[120px]" />
      </div>

      {/* Main Container */}
      <div className="max-w-6xl w-full z-10">
        <ProductDisplay />
      </div>
    </section>
  )
}
