import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroScroll() {
  const containerRef = useRef(null)

  // Track scroll progress of this 200vh section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Transformations for the main card container
  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 0.8, 0.6], { clamp: true })

  // Custom transform functions to safely interpolate different units (px, % and vh) based on viewport width/height
  const cardWidth = useTransform(scrollYProgress, (value) => {
    const progress = Math.min(1, Math.max(0, value / 0.6))
    const start = typeof window !== 'undefined' ? window.innerWidth : 1280
    const end = Math.min(576, start)
    return start + (end - start) * progress
  })

  const cardHeight = useTransform(scrollYProgress, (value) => {
    const progress = Math.min(1, Math.max(0, value / 0.6))
    const start = typeof window !== 'undefined' ? window.innerHeight : 720
    const end = Math.min(324, start)
    return start + (end - start) * progress
  })

  const cardBorderRadius = useTransform(scrollYProgress, [0, 0.3, 0.6], ["0px", "24px", "24px"], { clamp: true })
  const cardBorderOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1], { clamp: true })
  const cardY = useTransform(scrollYProgress, [0, 0.6], ["0%", "24%"], { clamp: true })

  // Transformations for Hero contents (fade out during scroll)
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0], { clamp: true })
  const heroContentScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.85], { clamp: true })

  // Transformations for How It Works contents (fade in during scroll)
  const howItWorksOpacity = useTransform(scrollYProgress, [0.35, 0.65], [0, 1], { clamp: true })
  const howItWorksY = useTransform(scrollYProgress, [0.35, 0.65], [40, 0], { clamp: true })

  // Outer character reveal transforms (slide in from screen borders)
  const charLeftX = useTransform(scrollYProgress, [0.3, 0.7], [-1000, 0], { clamp: true })
  const charRightX = useTransform(scrollYProgress, [0.3, 0.7], [1000, 0], { clamp: true })
  const charLeftY = useTransform(scrollYProgress, [0.3, 0.7], [250, 0], { clamp: true })
  const charRightY = useTransform(scrollYProgress, [0.3, 0.7], [250, 0], { clamp: true })

  // Hanging characters - stop early so they stay at the desired mid-screen position
  const hangingLeftY = useTransform(scrollYProgress, [0.20, 0.38], [-1400, -850], { clamp: true })
  const hangingRightY = useTransform(scrollYProgress, [0.20, 0.38], [-1400, -850], { clamp: true })

  // Silhouette and video player opacity transforms
  const silhouetteOpacity = useTransform(scrollYProgress, [0.3, 0.7], [0, 0.05], { clamp: true })
  const videoPlayerOpacity = useTransform(scrollYProgress, [0.45, 0.75], [0, 1], { clamp: true })


  return (
    <section ref={containerRef} id="home" style={{ position: 'relative' }} className="relative h-[200vh] w-full" aria-label="Hero and How It Works">
      {/* Sticky viewport containing the animation */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">

        {/* ===== OUTER BORDER DECORATIONS (Decorative HUD / Ambient elements) ===== */}
        <div aria-hidden="true" className="pointer-events-none select-none">
          {/* Edge Runner Light Beams - traveling along all 4 edges */}
          <div className="edge-runner-top z-[5]" />
          <div className="edge-runner-top z-[5]" style={{ animationDelay: '3s' }} />
          <div className="edge-runner-bottom z-[5]" />
          <div className="edge-runner-bottom z-[5]" style={{ animationDelay: '4s' }} />
          <div className="edge-runner-left z-[5]" />
          <div className="edge-runner-left z-[5]" style={{ animationDelay: '3.5s' }} />
          <div className="edge-runner-right z-[5]" />
          <div className="edge-runner-right z-[5]" style={{ animationDelay: '4.5s' }} />

          {/* Corner HUD Brackets */}
          <div className="corner-hud corner-hud--tl z-[5]" />
          <div className="corner-hud corner-hud--tr z-[5]" />
          <div className="corner-hud corner-hud--bl z-[5]" />
          <div className="corner-hud corner-hud--br z-[5]" />

          {/* Ambient Corner Glow Orbs */}
          <div className="corner-orb z-[1] w-40 h-40 bg-twny-purple/30 -top-10 -left-10" />
          <div className="corner-orb z-[1] w-32 h-32 bg-twny-pink/25 -top-8 -right-8" style={{ animationDelay: '1.5s' }} />
          <div className="corner-orb z-[1] w-36 h-36 bg-twny-blue/25 -bottom-10 -left-10" style={{ animationDelay: '3s' }} />
          <div className="corner-orb z-[1] w-28 h-28 bg-twny-yellow/15 -bottom-8 -right-8" style={{ animationDelay: '4.5s' }} />

          {/* Data Stream Rain Lines (left side) */}
          <div className="data-stream z-[2] left-[4%]" style={{ animationDelay: '0s', height: '40px' }} />
          <div className="data-stream z-[2] left-[6%]" style={{ animationDelay: '1.2s', height: '25px' }} />
          <div className="data-stream z-[2] left-[8%]" style={{ animationDelay: '2.5s', height: '35px' }} />
          <div className="data-stream z-[2] left-[2%]" style={{ animationDelay: '3.8s', height: '20px' }} />
          {/* Data Stream Rain Lines (right side) */}
          <div className="data-stream z-[2] right-[4%]" style={{ animationDelay: '0.6s', height: '30px', background: 'linear-gradient(180deg, transparent, rgba(247,37,133,0.3), transparent)' }} />
          <div className="data-stream z-[2] right-[6%]" style={{ animationDelay: '1.8s', height: '45px', background: 'linear-gradient(180deg, transparent, rgba(247,37,133,0.3), transparent)' }} />
          <div className="data-stream z-[2] right-[8%]" style={{ animationDelay: '3.2s', height: '28px', background: 'linear-gradient(180deg, transparent, rgba(247,37,133,0.3), transparent)' }} />
          <div className="data-stream z-[2] right-[2%]" style={{ animationDelay: '4.4s', height: '22px', background: 'linear-gradient(180deg, transparent, rgba(247,37,133,0.3), transparent)' }} />

          {/* Crosshair Markers at edge midpoints */}
          <div className="crosshair z-[3] left-[8px] top-1/2 -translate-y-1/2" />
          <div className="crosshair z-[3] right-[8px] top-1/2 -translate-y-1/2" style={{ animationDelay: '2s' }} />
          <div className="crosshair z-[3] top-[8px] left-1/2 -translate-x-1/2" style={{ animationDelay: '1s' }} />
          <div className="crosshair z-[3] bottom-[8px] left-1/2 -translate-x-1/2" style={{ animationDelay: '3s' }} />

          {/* Diamond Accent Decorations scattered on outer edges */}
          <div className="diamond-deco z-[3] top-[20%] left-[12px]" style={{ animationDelay: '0s' }} />
          <div className="diamond-deco z-[3] top-[70%] left-[10px]" style={{ animationDelay: '1.5s', borderColor: 'rgba(67,97,238,0.4)' }} />
          <div className="diamond-deco z-[3] top-[30%] right-[12px]" style={{ animationDelay: '0.8s', borderColor: 'rgba(255,214,10,0.4)' }} />
          <div className="diamond-deco z-[3] top-[80%] right-[10px]" style={{ animationDelay: '2.2s' }} />
          <div className="diamond-deco z-[3] bottom-[35%] left-[20px]" style={{ animationDelay: '1s', borderColor: 'rgba(123,47,247,0.4)' }} />
          <div className="diamond-deco z-[3] bottom-[40%] right-[18px]" style={{ animationDelay: '2.8s', borderColor: 'rgba(67,97,238,0.4)' }} />

          {/* Coordinate Labels (gaming HUD style) */}
          <span className="coord-label z-[4] top-[22px] left-[22px]">00.x1</span>
          <span className="coord-label z-[4] top-[22px] right-[22px]" style={{ animationDelay: '1.2s', color: 'rgba(247,37,133,0.25)' }}>ff.a9</span>
          <span className="coord-label z-[4] bottom-[22px] left-[22px]" style={{ animationDelay: '2.4s', color: 'rgba(67,97,238,0.25)' }}>0b.09</span>
          <span className="coord-label z-[4] bottom-[22px] right-[22px]" style={{ animationDelay: '3.6s', color: 'rgba(255,214,10,0.2)' }}>7b.2f</span>

          {/* Edge Accent Lines - thin glowing lines along each border */}
          <div className="edge-accent z-[2] top-0 left-[10%] w-[30%] h-[1px] bg-gradient-to-r from-transparent via-twny-purple/20 to-transparent" />
          <div className="edge-accent z-[2] top-0 right-[10%] w-[20%] h-[1px] bg-gradient-to-r from-transparent via-twny-pink/20 to-transparent" style={{ animationDelay: '2.5s' }} />
          <div className="edge-accent z-[2] bottom-0 left-[15%] w-[25%] h-[1px] bg-gradient-to-r from-transparent via-twny-blue/20 to-transparent" style={{ animationDelay: '1.2s' }} />
          <div className="edge-accent z-[2] bottom-0 right-[5%] w-[35%] h-[1px] bg-gradient-to-r from-transparent via-twny-purple/15 to-transparent" style={{ animationDelay: '3.8s' }} />
          <div className="edge-accent z-[2] left-0 top-[15%] h-[20%] w-[1px] bg-gradient-to-b from-transparent via-twny-purple/20 to-transparent" style={{ animationDelay: '0.8s' }} />
          <div className="edge-accent z-[2] left-0 bottom-[15%] h-[25%] w-[1px] bg-gradient-to-b from-transparent via-twny-blue/15 to-transparent" style={{ animationDelay: '4s' }} />
          <div className="edge-accent z-[2] right-0 top-[20%] h-[15%] w-[1px] bg-gradient-to-b from-transparent via-twny-pink/20 to-transparent" style={{ animationDelay: '1.8s' }} />
          <div className="edge-accent z-[2] right-0 bottom-[10%] h-[30%] w-[1px] bg-gradient-to-b from-transparent via-twny-yellow/10 to-transparent" style={{ animationDelay: '3s' }} />
        </div>

        {/* Background diagonal gradients & decorative elements */}
        <div className="absolute inset-0 z-0 bg-[#0B0914]">
          {/* Cyber Grid Overlay */}
          <div aria-hidden="true" className="absolute inset-0 cyber-grid opacity-40 pointer-events-none select-none" />

          {/* Rotating Geometric Decorations */}
          <div aria-hidden="true" className="absolute top-[10%] left-[8%] w-32 h-32 border border-twny-purple/10 rounded-lg animate-geo-rotate pointer-events-none select-none" />
          <div aria-hidden="true" className="absolute top-[5%] right-[12%] w-24 h-24 border border-twny-pink/10 rounded-full animate-geo-rotate-reverse pointer-events-none select-none" />
          <div aria-hidden="true" className="absolute bottom-[20%] left-[20%] w-16 h-16 border border-twny-blue/10 rotate-45 animate-geo-rotate pointer-events-none select-none" />
          <div aria-hidden="true" className="absolute bottom-[15%] right-[18%] w-20 h-20 border border-twny-purple/8 rounded-lg animate-geo-rotate-reverse pointer-events-none select-none" />

          {/* Floating Sparkle Stars */}
          <div aria-hidden="true" className="absolute top-[15%] left-[25%] w-2 h-2 bg-twny-yellow rounded-full animate-sparkle pointer-events-none select-none" style={{ animationDelay: '0s' }} />
          <div aria-hidden="true" className="absolute top-[30%] right-[20%] w-1.5 h-1.5 bg-twny-pink rounded-full animate-sparkle pointer-events-none select-none" style={{ animationDelay: '0.8s' }} />
          <div aria-hidden="true" className="absolute top-[60%] left-[15%] w-1 h-1 bg-twny-blue rounded-full animate-sparkle pointer-events-none select-none" style={{ animationDelay: '1.6s' }} />
          <div aria-hidden="true" className="absolute top-[45%] right-[30%] w-2 h-2 bg-white rounded-full animate-sparkle pointer-events-none select-none" style={{ animationDelay: '2s' }} />
          <div aria-hidden="true" className="absolute bottom-[25%] left-[40%] w-1.5 h-1.5 bg-twny-yellow rounded-full animate-sparkle pointer-events-none select-none" style={{ animationDelay: '1.2s' }} />
          <div aria-hidden="true" className="absolute top-[20%] right-[45%] w-1.5 h-1.5 bg-twny-purple rounded-full animate-sparkle pointer-events-none select-none" style={{ animationDelay: '0.4s' }} />

          {/* Drifting ambient particles */}
          <div aria-hidden="true" className="absolute bottom-[10%] left-[10%] w-1 h-1 bg-twny-purple/40 rounded-full animate-drift pointer-events-none select-none" style={{ animationDelay: '0s' }} />
          <div aria-hidden="true" className="absolute bottom-[20%] left-[50%] w-1.5 h-1.5 bg-twny-pink/30 rounded-full animate-drift pointer-events-none select-none" style={{ animationDelay: '2s' }} />
          <div aria-hidden="true" className="absolute bottom-[5%] right-[25%] w-1 h-1 bg-twny-blue/40 rounded-full animate-drift pointer-events-none select-none" style={{ animationDelay: '4s' }} />

          {/* Faint Face Silhouettes in the background */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: silhouetteOpacity }}
            className="absolute left-[-10%] top-[20%] w-[45%] aspect-square max-w-[500px] pointer-events-none select-none"
          >
            <img
              src="/src/assets/images/standing_gr.png"
              alt=""
              className="w-full h-full object-contain filter grayscale brightness-200"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: silhouetteOpacity }}
            className="absolute right-[-10%] top-[20%] w-[45%] aspect-square max-w-[500px] pointer-events-none select-none"
          >
            <img
              src="/src/assets/images/robot_front.png"
              alt=""
              className="w-full h-full object-contain filter grayscale scale-x-[-1] brightness-200"
            />
          </motion.div>
        </div>

        {/* --- HOW IT WORKS HEADER AND Outer elements (Fades in) --- */}
        <motion.div
          style={{ opacity: howItWorksOpacity, y: howItWorksY }}
          className="absolute top-24 z-20 flex flex-col items-center text-center px-4 max-w-xl pointer-events-none"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            How It Works
          </h2>
          <p className="text-twny-pink text-sm md:text-base font-bold mt-2">
            Helping to Create Better Gaming Experiences
          </p>
          <p className="text-slate-400 text-xs md:text-sm mt-3 px-4 hidden sm:block">
            Twny Labs captures rich telemetry data directly from controllers and player movements, processing it through machine learning models to synthesize insights and enhance game responsiveness.
          </p>
          <button className="pointer-events-auto mt-4 bg-twny-purple border-2 border-black text-white font-bold text-xs md:text-sm px-6 py-2.5 rounded-xl shadow-neo hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
            Learn More
          </button>
        </motion.div>

        {/* --- OUTER SIDE CHARACTERS (Slide in as card shrinks) --- */}

        {/* Left Side: Hanging Man */}
        <motion.div
          aria-hidden="true"
          style={{ y: hangingLeftY }}
          className="absolute left-[8%] top-0 z-30 w-20 sm:w-28 flex flex-col items-center pointer-events-none select-none"
        >
          {/* Visible glowing rope */}
          <div className="w-[3px] h-[900px] mb-[-4px] bg-gradient-to-b from-twny-purple/60 via-twny-pink/40 to-twny-purple/20 rounded-full rope-glow" />
          <img
            src="/src/assets/images/men_processed.png"
            alt=""
            className="w-full h-auto filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] drop-shadow-[0_0_12px_rgba(123,47,247,0.3)]"
          />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ x: charLeftX, y: charLeftY }}
          className="absolute left-[2%] bottom-[2%] z-30 w-32 sm:w-48 md:w-56 pointer-events-none select-none"
        >
          <img
            src="/src/assets/images/gamer_girl.png"
            alt=""
            className="w-full h-auto filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
          />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ x: charLeftX }}
          className="absolute left-[15%] bottom-[15%] z-20 w-16 sm:w-24 pointer-events-none select-none hidden sm:block"
        >
          <img
            src="/src/assets/images/scientist_tablet_man.png"
            alt=""
            className="w-full h-auto"
          />
        </motion.div>

        {/* Right Side: Hanging Girl */}
        <motion.div
          aria-hidden="true"
          style={{ y: hangingRightY }}
          className="absolute right-[8%] top-0 z-30 w-20 sm:w-28 flex flex-col items-center pointer-events-none select-none"
        >
          {/* Visible glowing rope */}
          <div className="w-[3px] h-[900px] mb-[-4px] bg-gradient-to-b from-twny-pink/60 via-twny-purple/40 to-twny-pink/20 rounded-full rope-glow" />
          <img
            src="/src/assets/images/girl_processed.png"
            alt=""
            className="w-full h-auto filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] drop-shadow-[0_0_12px_rgba(247,37,133,0.3)]"
          />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ x: charRightX, y: charRightY }}
          className="absolute right-[2%] bottom-[2%] z-30 w-28 sm:w-40 md:w-48 pointer-events-none select-none"
        >
          <img
            src="/src/assets/images/gamer_boy.png"
            alt=""
            className="w-full h-auto filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
          />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ x: charRightX }}
          className="absolute right-[15%] bottom-[15%] z-20 w-16 sm:w-24 pointer-events-none select-none hidden sm:block"
        >
          <img
            src="/src/assets/images/scientist_tablet_woman.png"
            alt=""
            className="w-full h-auto"
          />
        </motion.div>

        {/* --- TRANSFORMING CORE CARD (ELIXIR -> Video Player) --- */}
        <motion.div
          id="how-it-works"
          style={{
            width: cardWidth,
            height: cardHeight,
            borderRadius: cardBorderRadius,
            y: cardY,
            scale: cardScale,
          }}
          className="relative bg-[#161224] overflow-hidden z-10 flex items-center justify-center"
        >
          {/* Card background image */}
          <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none select-none">
            <img
              src="/src/assets/images/background.jpg"
              alt=""
              className="w-full h-full object-cover"
            />
            {/* Subtle overlay to ensure text readability */}
            <div className="absolute inset-0 bg-black/15" />
          </div>

          {/* Scan line effect */}
          <div aria-hidden="true" className="hero-scanline z-[1] pointer-events-none select-none" style={{ animationDelay: '0s' }} />
          <div aria-hidden="true" className="hero-scanline z-[1] pointer-events-none select-none" style={{ animationDelay: '2.5s' }} />

          {/* 1. HERO CONTENT LAYER (Visible at scrollProgress=0, Fades out) */}
          <motion.div
            style={{ opacity: heroContentOpacity, scale: heroContentScale }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-between p-6 sm:p-10 pointer-events-auto"
          >
            {/* Health / badge indicator on left */}
            <div aria-hidden="true" className="absolute left-4 sm:left-6 top-[25%] flex flex-col items-center space-y-2 pointer-events-none select-none">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-black bg-twny-purple shadow-neo overflow-hidden flex items-center justify-center animate-badge-pulse">
                <img
                  src="/src/assets/images/standing_gr.png"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-2.5 h-16 sm:h-24 rounded-full border-2 border-black bg-twny-dark flex flex-col overflow-hidden">
                <div className="bg-twny-pink h-1/2 w-full animate-pulse-glow" />
                <div className="bg-twny-blue h-1/2 w-full" />
              </div>
            </div>

            {/* Central Elixir Game Title Text */}
            <div className="flex flex-col items-center mt-[clamp(3.5rem,15vh,19vh)]">
              {/* Top border line with glow */}
              <div aria-hidden="true" className="w-[clamp(7rem,18vw,20rem)] h-[clamp(2px,0.22vw,3px)] bg-gradient-to-r from-transparent via-white to-transparent mb-3 shadow-[0_0_8px_rgba(255,255,255,0.4)] pointer-events-none select-none" />
              <h1 className="text-[clamp(2.25rem,6.5vw,7.5rem)] font-extrabold tracking-widest select-none text-shimmer drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] leading-none" style={{ fontFamily: 'sans-serif' }}>
                ELIXIR
              </h1>
              {/* Bottom border line with glow */}
              <div aria-hidden="true" className="w-[clamp(7rem,18vw,20rem)] h-[clamp(2px,0.22vw,3px)] bg-gradient-to-r from-transparent via-white to-transparent mt-3 shadow-[0_0_8px_rgba(255,255,255,0.4)] pointer-events-none select-none" />

              <span className="text-[clamp(10px,1.1vw,15px)] font-mono font-bold tracking-widest text-white/90 bg-black/40 px-[clamp(0.6rem,1.5vw,1.6rem)] py-[clamp(0.25rem,0.5vw,0.6rem)] rounded-full border border-white/20 mt-[clamp(0.6rem,2.5vh,2rem)] uppercase backdrop-blur-sm shadow-[0_0_12px_rgba(123,47,247,0.2)]">
                Decentralized Player Insights
              </span>
            </div>

            {/* Left/Right Character Overlay */}
            <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[45%] flex justify-between px-6 pointer-events-none select-none overflow-hidden">
              <img
                src="/src/assets/images/player.png"
                alt=""
                className="h-full w-auto object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
              />
              <img
                src="/src/assets/images/owl.png"
                alt=""
                className="h-[75%] w-auto object-contain self-center filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] animate-float"
              />
            </div>

            {/* Scroll Indicator badge - orbital style */}
            <div aria-hidden="true" className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-white/60 text-[10px] font-bold tracking-widest uppercase pointer-events-none select-none">
              <div className="relative w-6 h-6 flex items-center justify-center">
                <span className="animate-bounce text-sm">↓</span>
                <div className="absolute w-1.5 h-1.5 bg-twny-pink rounded-full animate-orbit" />
              </div>
              <span className="animate-pulse-glow">Scroll Down</span>
            </div>
          </motion.div>

          {/* 2. VIDEO PLAYER CONTENT LAYER (Fades in, active when card is small) */}
          <motion.div
            style={{ opacity: videoPlayerOpacity }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4 bg-twny-dark/80"
          >
            {/* Mock video container showing "PAUSED" or playing video loop */}
            <div className="absolute inset-3 border-2 border-slate-700/60 rounded-xl overflow-hidden bg-black/60 flex items-center justify-center">
              <video
                src="/videos/promotional_video.mp4"
                className="w-full h-full object-cover opacity-60"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Twny Labs Promotional video preview"
              />
              {/* Overlay elements */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-twny-dark via-transparent to-transparent pointer-events-none select-none" />
              <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center space-y-2 pointer-events-none select-none">
                <div className="w-14 h-14 rounded-full border-3 border-white bg-twny-purple/30 backdrop-blur-sm flex items-center justify-center shadow-lg">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1" />
                </div>
                <span className="text-[10px] font-mono text-white/80 bg-black/60 border border-slate-700/80 px-2 py-0.5 rounded tracking-widest uppercase animate-pulse">
                  System Preview
                </span>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}
