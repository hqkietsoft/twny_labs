import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function XrayViewer() {
  const [scannerPos, setScannerPos] = useState({ top: 30, height: 35 }) // percentages
  const containerRef = useRef(null)

  useEffect(() => {
    // Animate scanner up and down continuously
    let startTime = null
    const duration = 6000 // 6 seconds loop

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = (elapsed % duration) / duration // 0 to 1

      // Map progress to y-position: sine wave between 5% and 55%
      const angle = progress * Math.PI * 2
      // Cosine gives smooth start and end
      const topPos = 30 + Math.cos(angle) * 25 // sweeps from 5% to 55%

      setScannerPos({
        top: topPos,
        height: 30
      })

      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [])

  // Calculate clip path percentage values
  const clipTop = scannerPos.top
  const clipBottom = scannerPos.top + scannerPos.height

  return (
    <div 
      ref={containerRef}
      className="relative w-full max-w-[420px] aspect-[3/4] bg-twny-dark/40 border-3 border-black rounded-3xl shadow-neo flex items-center justify-center overflow-hidden"
    >
      {/* Background neon grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(123,47,247,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(123,47,247,0.05)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Aspect-matched wrapper container for perfect overlay and clipping alignment */}
      <div className="relative w-full h-full flex items-start justify-center overflow-hidden">
        {/* Base Layer: Normal Character */}
        <img 
          src="/src/assets/images/robot_front.png" 
          alt="Robot Front View" 
          className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none scale-110"
        />

        {/* Overlay Layer: X-Ray Skeleton (Clipped to scanner position) */}
        <img 
          src="/src/assets/images/robot_xray.png" 
          alt="Robot Xray View" 
          className="absolute inset-0 w-full h-full object-cover object-top select-none pointer-events-none scale-110"
          style={{
            clipPath: `polygon(0% ${clipTop}%, 100% ${clipTop}%, 100% ${clipBottom}%, 0% ${clipBottom}%)`,
            WebkitClipPath: `polygon(0% ${clipTop}%, 100% ${clipTop}%, 100% ${clipBottom}%, 0% ${clipBottom}%)`
          }}
        />

        {/* Scanner Frame */}
        <div 
          className="absolute left-[-8px] right-[-8px] border-3 border-[#00f3ff] rounded-lg shadow-[0_0_15px_#00f3ff] pointer-events-none z-10 flex flex-col justify-between"
          style={{
            top: `${scannerPos.top}%`,
            height: `${scannerPos.height}%`
          }}
        >
          {/* Glow Line Top */}
          <div className="w-full h-1 bg-[#00f3ff] shadow-[0_0_10px_#00f3ff]" />
          
          {/* scanner status tag */}
          <div className="absolute top-2 left-2 bg-[#00f3ff]/20 text-[#00f3ff] text-[9px] font-mono px-1.5 py-0.5 rounded border border-[#00f3ff]/50 uppercase tracking-widest font-bold animate-pulse">
            Telemetry Scan
          </div>
          
          {/* Glow Line Bottom */}
          <div className="w-full h-1 bg-[#00f3ff] shadow-[0_0_10px_#00f3ff]" />
        </div>
      </div>
      
      {/* Side status bar decorative */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col space-y-1.5 z-20">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i} 
            className={`w-1.5 h-1.5 rounded-full border border-black ${
              clipTop > 10 * i && clipTop < 10 * i + 30 
                ? 'bg-[#00f3ff] shadow-[0_0_6px_#00f3ff]' 
                : 'bg-slate-700'
            }`} 
          />
        ))}
      </div>
    </div>
  )
}
