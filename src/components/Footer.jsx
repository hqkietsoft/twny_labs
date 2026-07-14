import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Twitter, MessageSquare, ArrowRight } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="relative w-full overflow-hidden bg-twny-dark border-t-3 border-black">
      
      {/* 1. FINAL CTA SECTION (Vibrant Gradient Background) */}
      <div className="relative w-full py-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Sky gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-twny-purple via-twny-pink to-twny-blue z-0" />
        
        {/* Decorative Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        {/* Floating circles decor */}
        <div className="absolute top-[10%] left-[10%] w-16 h-16 rounded-full bg-white/10 blur-sm animate-float" />
        <div className="absolute bottom-[10%] right-[10%] w-24 h-24 rounded-full bg-white/10 blur-md animate-float" style={{ animationDelay: '1.5s' }} />

        {/* Content */}
        <div className="max-w-2xl w-full z-10 flex flex-col items-center space-y-6">
          <span className="bg-black text-twny-yellow text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest border border-twny-yellow/30 shadow-[0_0_8px_rgba(255,214,10,0.3)]">
            Ready to Upgrade?
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">
            Start Your Journey Today
          </h2>
          <p className="text-white/90 text-sm md:text-lg max-w-lg leading-relaxed">
            Elevate your player experiences, unlock next-gen telemetry feedback, and integrate our SDK in minutes.
          </p>
          
          {/* Prominent Pop-In CTA Button */}
          <motion.button 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.1
            }}
            className="flex items-center space-x-2 bg-twny-yellow text-black font-extrabold text-base md:text-lg px-10 py-4 rounded-2xl border-3 border-black shadow-neo hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-150"
          >
            <span>Explore Now</span>
            <ArrowRight className="w-5 h-5 stroke-[2.5px]" />
          </motion.button>
        </div>
      </div>

      {/* 2. FOOTER LINKS & FOOTER MASCOT (Dark Space Background) */}
      <div className="relative w-full pt-16 pb-8 px-6 bg-twny-dark border-t-3 border-black flex flex-col items-center">
        
        {/* Mascot jumping/waving next to footer */}
        <div className="absolute right-[5%] bottom-[45%] md:bottom-[30%] z-20 w-24 md:w-36 pointer-events-none select-none animate-jump-wave">
          <img 
            src="/src/assets/images/owl.png" 
            alt="Jumping Cyber Owl Mascot" 
            className="w-full h-auto filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="max-w-6xl w-full flex flex-col md:flex-row justify-between items-start gap-12 z-10">
          {/* Left Column: Brand info */}
          <div className="flex flex-col space-y-4 max-w-sm text-left">
            <div className="flex items-center space-x-3">
              <img src="/src/assets/images/logo_purple.png" alt="Twny Labs" className="w-8 h-8" />
              <span className="text-lg font-bold uppercase tracking-wider text-white">Twny Labs</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Bridging hand telemetry, machine learning, and game design to empower players and creators worldwide.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="p-2 bg-twny-card border-2 border-black hover:border-twny-purple text-slate-400 hover:text-white rounded-xl shadow-neo transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-twny-card border-2 border-black hover:border-twny-purple text-slate-400 hover:text-white rounded-xl shadow-neo transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-twny-card border-2 border-black hover:border-twny-purple text-slate-400 hover:text-white rounded-xl shadow-neo transition-all">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-twny-card border-2 border-black hover:border-twny-purple text-slate-400 hover:text-white rounded-xl shadow-neo transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Columns: Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16 text-left">
            <div className="flex flex-col space-y-3">
              <span className="text-xs font-bold text-twny-pink uppercase tracking-widest">Platform</span>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">SDK Integrations</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Telemetry Hub</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Pricing Plans</a>
            </div>
            
            <div className="flex flex-col space-y-3">
              <span className="text-xs font-bold text-twny-purple uppercase tracking-widest">Company</span>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">About Us</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Careers</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Press Kit</a>
            </div>

            <div className="flex flex-col space-y-3 col-span-2 sm:col-span-1">
              <span className="text-xs font-bold text-twny-blue uppercase tracking-widest">Resources</span>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Documentation</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="max-w-6xl w-full border-t border-slate-800/80 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 z-10 gap-4">
          <span>&copy; {currentYear} Twny Labs Inc. Built with React & Tailwind CSS.</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Security</a>
            <a href="#" className="hover:text-slate-300 transition-colors">System Status</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
