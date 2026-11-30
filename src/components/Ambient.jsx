import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function Ambient() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const scaleX = useTransform(smooth, [0, 1], [0, 1])
  const scanY = useTransform(smooth, [0, 1], ['0%', '100%'])

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__grid" />
      <div className="ambient__grain" />
      <motion.div className="ambient__progress" style={{ scaleX: reduced ? 1 : scaleX }} />
      <div className="ambient__rail">
        <span className="ambient__rail-label">SCROLL / INDEX</span>
        <span className="ambient__rail-line">
          <motion.i style={{ top: reduced ? '100%' : scanY }} />
        </span>
      </div>
    </div>
  )
}
