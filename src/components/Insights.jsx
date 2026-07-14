import React from 'react'
import XrayViewer from './XrayViewer'
import { BarChart3, ShieldAlert, Cpu } from 'lucide-react'

export default function Insights() {
  return (
    <section 
      id="insights" 
      className="relative min-h-screen w-full flex items-center justify-center py-20 px-6 bg-gradient-to-b from-[#0B0914] via-[#110e1e] to-[#0B0914] overflow-hidden"
    >
      {/* Decorative colored blobs in background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[35%] aspect-square rounded-full bg-twny-purple/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[35%] aspect-square rounded-full bg-twny-pink/10 blur-[120px]" />
      </div>

      {/* Main Container */}
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-16 z-10">
        
        {/* Left Side: X-Ray Scanner Graphic */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative group w-full max-w-[420px]">
            {/* Glowing neon halo behind character */}
            <div aria-hidden="true" className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-twny-purple via-cyan-400 to-twny-pink opacity-20 blur-xl group-hover:opacity-35 transition-opacity duration-500 pointer-events-none select-none" />
            <XrayViewer />
          </div>
        </div>


        {/* Right Side: Copy & Content */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-8 text-left">
          <div className="flex items-center space-x-3">
            <span className="bg-twny-pink text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Analytics
            </span>
            <span className="text-twny-blue text-sm font-bold flex items-center">
              <Cpu className="w-4 h-4 mr-1.5 animate-spin" style={{ animationDuration: '4s' }} aria-hidden="true" />
              Telemetry API
            </span>
          </div>

          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight uppercase">
              INSIGHTS
            </h2>
            <h3 className="text-2xl font-bold text-twny-yellow">
              Our Analytics Reveal What Happens Beneath the Surface
            </h3>
          </div>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Standard metrics only capture the outcomes. Twny Labs dissects your players' inputs, mechanical wear, latency spikes, and muscle strain to generate a comprehensive telemetry portrait. Optimize your controls, predict player fatigue, and upgrade UI feedback mechanisms in real-time.
          </p>

          {/* Core Telemetry Features List */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <li className="flex items-start space-x-3 bg-twny-card/40 border-2 border-black/50 p-4 rounded-2xl shadow-neo hover:translate-y-[-2px] transition-all">
              <div aria-hidden="true" className="p-2 bg-twny-purple/20 text-twny-purple rounded-lg border border-twny-purple/40 select-none">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Muscle Engagement API</h4>
                <p className="text-slate-400 text-xs mt-0.5">Captures hand pressure & trigger response metrics.</p>
              </div>
            </li>

            <li className="flex items-start space-x-3 bg-twny-card/40 border-2 border-black/50 p-4 rounded-2xl shadow-neo hover:translate-y-[-2px] transition-all">
              <div aria-hidden="true" className="p-2 bg-twny-pink/20 text-twny-pink rounded-lg border border-twny-pink/40 select-none">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Mechanical Latency</h4>
                <p className="text-slate-400 text-xs mt-0.5">Tracks switch bounce times and signal noise.</p>
              </div>
            </li>
          </ul>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 pt-4 w-full">
            <button className="flex-1 sm:flex-none bg-twny-pink text-white border-2 border-black px-8 py-3.5 rounded-2xl font-bold shadow-neo hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
              Case Study
            </button>
            <button className="flex-1 sm:flex-none border-2 border-slate-700 bg-twny-card/50 hover:bg-twny-card text-white px-8 py-3.5 rounded-2xl font-bold transition-colors">
              Learn More
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
