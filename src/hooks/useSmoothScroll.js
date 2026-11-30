import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'

export function useSmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })

    window.__atlasLenis = lenis
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      delete window.__atlasLenis
    }
  }, [reduced])
}

export function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return
  if (window.__atlasLenis) window.__atlasLenis.scrollTo(target, { offset: -72 })
  else target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
