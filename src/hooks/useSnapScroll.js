import { useEffect, useRef, useCallback } from 'react'

/**
 * useSnapScroll - intercepts wheel/touch events and auto-scrolls to
 * the next or previous "snap point" with a smooth requestAnimationFrame animation.
 * 
 * Snap points are computed from elements with `[data-snap-section]`.
 * 
 * In the final section (Footer), snap scrolling is disabled to allow normal,
 * free scrolling downwards to view all links, social icons, and copyright.
 */
export default function useSnapScroll() {
  const isScrolling = useRef(false)
  const lastScrollTime = useRef(0)
  const touchStartY = useRef(0)
  const animationFrameId = useRef(null)

  /**
   * Build an array of snap-point Y positions.
   */
  const getSnapPoints = useCallback(() => {
    const sections = Array.from(document.querySelectorAll('[data-snap-section]'))
    const vh = window.innerHeight
    const points = []

    sections.forEach((sec) => {
      const top = sec.offsetTop
      const height = sec.offsetHeight

      if (height > vh * 1.5) {
        // Insert multiple snap stops for tall sections
        const steps = Math.round(height / vh)
        for (let i = 0; i < steps; i++) {
          points.push(top + i * vh)
        }
      } else {
        points.push(top)
      }
    })

    return points
  }, [])

  /**
   * Find the snap point closest to the current scroll position.
   */
  const getCurrentPointIndex = useCallback(() => {
    const points = getSnapPoints()
    const scrollY = window.scrollY
    let closestIdx = 0
    let closestDist = Infinity

    points.forEach((pt, i) => {
      const dist = Math.abs(scrollY - pt)
      if (dist < closestDist) {
        closestDist = dist
        closestIdx = i
      }
    })

    return closestIdx
  }, [getSnapPoints])

  const scrollToPoint = useCallback((index) => {
    const points = getSnapPoints()
    if (index < 0 || index >= points.length) return

    // Cancel any active animation frame
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current)
    }

    isScrolling.current = true
    const targetY = points[index]
    const startY = window.scrollY
    const distance = targetY - startY
    
    // Animation settings: 900ms for a smooth, premium feel
    const duration = 900
    let startTime = null

    const animate = (timestamp) => {
      if (startTime === null) {
        startTime = timestamp
      }
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function: easeInOutCubic (starts slow, accelerates, slows down)
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2

      window.scrollTo(0, startY + distance * ease)

      if (progress < 1) {
        animationFrameId.current = requestAnimationFrame(animate)
      } else {
        // Release scroll lock after animation completes + a tiny buffer for trackpad inertia
        setTimeout(() => {
          isScrolling.current = false
        }, 150)
      }
    }

    animationFrameId.current = requestAnimationFrame(animate)
  }, [getSnapPoints])

  useEffect(() => {
    const handleWheel = (e) => {
      // If currently snap animating or menu transition is active, block all wheel inputs
      if (isScrolling.current || window.isMenuScrolling) {
        e.preventDefault()
        return
      }

      const points = getSnapPoints()
      if (points.length === 0) return

      const footerSnapPoint = points[points.length - 1]
      const scrollY = window.scrollY
      const delta = e.deltaY

      // Disable snap scroll from the footer snap point downwards
      if (scrollY >= footerSnapPoint - 5) {
        if (delta > 0) {
          // Allow normal scroll downwards (free scrolling)
          return
        }
        if (delta < 0 && scrollY > footerSnapPoint + 5) {
          // Allow normal scroll upwards while still deep inside the footer
          return
        }
      }

      // Otherwise, prevent default and perform snap scroll
      e.preventDefault()

      if (Math.abs(delta) < 20) return // sensitivity filter

      const now = performance.now()
      // Throttling to prevent double-triggering on fast scroll/inertia (duration + buffer)
      if (now - lastScrollTime.current < 1050) return
      lastScrollTime.current = now

      const currentIdx = getCurrentPointIndex()
      const nextIdx = delta > 0 ? currentIdx + 1 : currentIdx - 1
      scrollToPoint(nextIdx)
    }

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e) => {
      if (isScrolling.current || window.isMenuScrolling) return

      const points = getSnapPoints()
      if (points.length === 0) return

      const footerSnapPoint = points[points.length - 1]
      const scrollY = window.scrollY
      const touchEndY = e.changedTouches[0].clientY
      const delta = touchStartY.current - touchEndY

      // Disable snap scroll from the footer snap point downwards for touch
      if (scrollY >= footerSnapPoint - 5) {
        if (delta > 0) {
          // Scroll down natively
          return
        }
        if (delta < 0 && scrollY > footerSnapPoint + 5) {
          // Scroll up natively
          return
        }
      }

      if (Math.abs(delta) < 40) return

      const now = performance.now()
      if (now - lastScrollTime.current < 1050) return
      lastScrollTime.current = now

      const currentIdx = getCurrentPointIndex()
      const nextIdx = delta > 0 ? currentIdx + 1 : currentIdx - 1
      scrollToPoint(nextIdx)
    }

    const handleKeyDown = (e) => {
      if (isScrolling.current || window.isMenuScrolling) {
        if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault()
        }
        return
      }

      const points = getSnapPoints()
      if (points.length === 0) return

      const footerSnapPoint = points[points.length - 1]
      const scrollY = window.scrollY

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (scrollY >= footerSnapPoint - 5) {
          // Allow native arrow/page down key scrolling
          return
        }
        e.preventDefault()
        const now = performance.now()
        if (now - lastScrollTime.current < 1050) return
        lastScrollTime.current = now
        const currentIdx = getCurrentPointIndex()
        scrollToPoint(currentIdx + 1)
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (scrollY >= footerSnapPoint - 5 && scrollY > footerSnapPoint + 5) {
          // Allow native arrow/page up key scrolling
          return
        }
        e.preventDefault()
        const now = performance.now()
        if (now - lastScrollTime.current < 1050) return
        lastScrollTime.current = now
        const currentIdx = getCurrentPointIndex()
        scrollToPoint(currentIdx - 1)
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [getCurrentPointIndex, scrollToPoint, getSnapPoints])
}
