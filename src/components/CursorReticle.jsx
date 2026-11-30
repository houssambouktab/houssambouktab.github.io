import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function CursorReticle() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 420, damping: 32, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 420, damping: 32, mass: 0.35 })

  useEffect(() => {
    if (reduced || !window.matchMedia?.('(pointer: fine)').matches) return undefined

    setEnabled(true)

    const handleMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      const isActive = event.target instanceof Element
        && Boolean(event.target.closest('a, button, [data-reticle]'))
      setActive((current) => (current === isActive ? current : isActive))
    }

    const hide = () => setVisible(false)

    window.addEventListener('pointermove', handleMove)
    document.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      setEnabled(false)
    }
  }, [reduced, x, y])

  if (!enabled) return null

  return (
    <motion.div
      className="cursor-reticle"
      style={{ x: springX, y: springY }}
      data-visible={visible ? 'true' : 'false'}
      aria-hidden="true"
    >
      <motion.i
        animate={{
          scale: active ? 1.65 : 1,
          borderColor: active ? 'rgba(169, 209, 142, 0.9)' : 'rgba(169, 209, 142, 0.38)',
        }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      />
      <span />
    </motion.div>
  )
}
