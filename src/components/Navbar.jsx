import React, { useState, useEffect } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const animateScrollTo = (targetY) => {
    window.isMenuScrolling = true
    const startY = window.scrollY
    const distance = targetY - startY
    const duration = 800
    const startTime = performance.now()

    const animate = (timestamp) => {
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 5) // easeOutQuint

      window.scrollTo(0, startY + distance * ease)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setTimeout(() => {
          window.isMenuScrolling = false
        }, 100)
      }
    }

    requestAnimationFrame(animate)
  }

  const scrollToSection = (id) => {
    if (id === 'top') {
      animateScrollTo(0)
      return
    }

    if (id === 'how-it-works') {
      animateScrollTo(window.innerHeight)
      return
    }

    const el = document.getElementById(id)
    if (el) {
      const snapSection = el.closest('[data-snap-section]')
      const targetY = snapSection ? snapSection.offsetTop : el.offsetTop
      animateScrollTo(targetY)
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 ${
      isScrolled 
        ? 'bg-twny-dark/80 border-b border-white/10 py-5 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-md' 
        : 'bg-transparent py-5 backdrop-blur-[2px] border-b border-transparent'
    }`}>
      <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Left Menu */}
        <ul className="hidden md:flex items-center space-x-8 w-1/3 justify-end pr-8">
          <li>
            <button 
              onClick={() => scrollToSection('how-it-works')} 
              className="text-sm font-semibold tracking-wider uppercase text-slate-300 hover:text-twny-pink hover:scale-105 transition-all duration-200"
            >
              How It Works
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('insights')} 
              className="text-sm font-semibold tracking-wider uppercase text-slate-300 hover:text-twny-pink hover:scale-105 transition-all duration-200"
            >
              Insights
            </button>
          </li>
        </ul>

        {/* Center Logo */}
        <div className="flex justify-center items-center w-full md:w-1/3 cursor-pointer" onClick={() => scrollToSection('top')}>
          <img 
            src="/src/assets/images/logo_white.png" 
            alt="Twny Labs Logo" 
            className="h-10 w-10 md:h-12 md:w-12 hover:rotate-12 transition-transform duration-300"
          />
          <span className="ml-3 text-xl font-bold tracking-wider text-white uppercase hidden sm:inline-block">
            Twny Labs
          </span>
        </div>

        {/* Right Menu */}
        <ul className="hidden md:flex items-center space-x-8 w-1/3 justify-start pl-8">
          <li>
            <button 
              onClick={() => scrollToSection('product')} 
              className="text-sm font-semibold tracking-wider uppercase text-slate-300 hover:text-twny-pink hover:scale-105 transition-all duration-200"
            >
              Product
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-sm font-semibold tracking-wider uppercase text-slate-300 hover:text-twny-pink hover:scale-105 transition-all duration-200"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile Toggle & Menu (shown on mobile instead of side menus) */}
        <div className="md:hidden flex items-center justify-between w-full sm:w-auto">
          <ul className="flex items-center space-x-4">
            <li>
              <button 
                onClick={() => scrollToSection('how-it-works')} 
                className="text-xs font-semibold uppercase text-slate-300 hover:text-twny-pink transition-colors"
              >
                How it Works
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('insights')} 
                className="text-xs font-semibold uppercase text-slate-300 hover:text-twny-pink transition-colors"
              >
                Insights
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('product')} 
                className="text-xs font-semibold uppercase text-slate-300 hover:text-twny-pink transition-colors"
              >
                Product
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-xs font-semibold uppercase text-slate-300 hover:text-twny-pink transition-colors"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
