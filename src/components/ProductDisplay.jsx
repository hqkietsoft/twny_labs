import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductDisplay() {
  const [activeMode, setActiveMode] = useState('telemetry') // 'telemetry' or 'ingame'

  return (
    <div className="flex flex-col lg:flex-row items-center gap-12 w-full">
      {/* Left copy column */}
      <div className="w-full lg:w-1/2 flex flex-col items-start space-y-6 text-left">
        <div className="flex items-center space-x-3">
          <span className="bg-twny-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Features
          </span>
          <span className="text-twny-yellow text-sm font-bold flex items-center">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-twny-yellow mr-2 animate-ping" />
            Live Sync
          </span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
          PRODUCT
        </h2>
        <h3 className="text-2xl font-bold text-twny-pink">
          Our AI Tracks User Metrics From Real World to Game
        </h3>
        
        <p className="text-slate-300 text-base md:text-lg leading-relaxed">
          Twny Labs bridges the gap between player input and in-game performance. By analyzing telemetry data from physical controllers, hand posture, and biometrics in real-time, our neural models translate your physical engagement directly into responsive gameplay mechanics.
        </p>

        {/* Interactive Mode Toggle */}
        <div role="tablist" aria-label="Product Visual Modes" className="flex bg-twny-dark border-2 border-black p-1.5 rounded-2xl shadow-neo w-full max-w-sm">
          <button
            role="tab"
            aria-selected={activeMode === 'telemetry'}
            aria-controls="mode-visual-panel"
            onClick={() => setActiveMode('telemetry')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 ${
              activeMode === 'telemetry'
                ? 'bg-twny-purple text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Telemetry Mode
          </button>
          <button
            role="tab"
            aria-selected={activeMode === 'ingame'}
            aria-controls="mode-visual-panel"
            onClick={() => setActiveMode('ingame')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 ${
              activeMode === 'ingame'
                ? 'bg-twny-pink text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            In-Game Mode
          </button>
        </div>

        <div className="flex flex-wrap gap-4 pt-2 w-full">
          <button className="flex-1 sm:flex-none bg-twny-yellow text-black border-2 border-black px-8 py-3.5 rounded-2xl font-bold shadow-neo hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-150">
            Request Demo
          </button>
          <button className="flex-1 sm:flex-none border-2 border-slate-700 bg-twny-card/50 hover:bg-twny-card text-white px-8 py-3.5 rounded-2xl font-bold transition-colors">
            View Docs
          </button>
        </div>
      </div>

      {/* Right visual scene column */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <div 
          id="mode-visual-panel"
          role="tabpanel"
          aria-label="Product Mode Visualizer"
          className="relative w-full max-w-[400px] aspect-[4/5] bg-twny-card/40 border-3 border-black rounded-3xl shadow-neo p-6 overflow-hidden flex items-center justify-center"
        >
          
          {/* Grid Background */}
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(247,37,133,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(247,37,133,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none select-none" />
          
          {/* Floating cyber owl in background */}
          <motion.img 
            aria-hidden="true"
            src="/src/assets/images/owl.png" 
            alt="" 
            className="absolute top-8 right-6 w-32 h-auto object-contain z-10 opacity-70 filter drop-shadow-[0_0_10px_rgba(123,47,247,0.5)] select-none pointer-events-none"
            animate={{
              y: [0, -12, 0],
              rotate: [0, 2, -2, 0],
              scale: [0.95, 1, 0.95]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
 
          {/* Standing scientists left/right observing */}
          <div aria-hidden="true" className="absolute bottom-4 left-4 z-20 w-24 opacity-80 select-none pointer-events-none">
            <img 
              src="/src/assets/images/scientist_tablet_man.png" 
              alt="" 
              className="w-full h-auto object-contain"
            />
          </div>
          <div aria-hidden="true" className="absolute bottom-4 right-4 z-20 w-24 opacity-80 select-none pointer-events-none">
            <img 
              src="/src/assets/images/scientist_thinking_woman.png" 
              alt="" 
              className="w-full h-auto object-contain"
            />
          </div>
 
          {/* Central Character display with cross-fade */}
          <div className="relative w-[70%] h-[75%] flex items-center justify-center z-10 bottom-6">
            <AnimatePresence mode="wait">
              {activeMode === 'telemetry' ? (
                <motion.div
                  key="telemetry"
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <img 
                    src="/src/assets/images/robot_gaming_controller.png" 
                    alt="Robot character playing with a controller" 
                    className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(123,47,247,0.4)]"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="ingame"
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <img 
                    src="/src/assets/images/robot_sword.png" 
                    alt="Robot character sitting with a sword active" 
                    className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(247,37,133,0.4)]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
 
          {/* Mode label indicator overlay */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black border-2 border-twny-purple/40 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest text-[#00f3ff] uppercase shadow-[0_0_10px_rgba(0,243,255,0.2)]">
            {activeMode === 'telemetry' ? 'STATUS: Telemetry Sync' : 'STATUS: Combat Active'}
          </div>
 
        </div>
      </div>
    </div>
  )
}
