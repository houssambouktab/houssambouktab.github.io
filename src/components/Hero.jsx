import { useCallback, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, ScanFace } from 'lucide-react'
import { profile } from '../data/profile.js'
import { scrollToSection } from '../hooks/useSmoothScroll.js'
import CaseAnalysisDialog from './CaseAnalysisDialog.jsx'
import MagneticButton from './MagneticButton.jsx'

const line = {
  hidden: { y: '110%' },
  show: (delay) => ({
    y: '0%',
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  const reduced = useReducedMotion()
  const heroRef = useRef(null)
  const triggerRef = useRef(null)
  const [analysisOpen, setAnalysisOpen] = useState(false)

  const closeAnalysis = useCallback(() => setAnalysisOpen(false), [])

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const portraitShift = useTransform(scrollYProgress, [0, 1], [0, -36])

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const springTiltX = useSpring(tiltX, { stiffness: 180, damping: 18, mass: 0.6 })
  const springTiltY = useSpring(tiltY, { stiffness: 180, damping: 18, mass: 0.6 })

  const handlePortraitMove = (event) => {
    if (reduced || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tiltY.set(px * 8)
    tiltX.set(py * -8)
  }

  const resetPortrait = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section className="hero" id="top" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__topline">
        <span>{profile.name} / {profile.title}</span>
        <span className="hero__topline-center">FULL-STACK WEB · SYSTEMS · API DEVELOPMENT</span>
        <span>PORTFOLIO 2026</span>
      </div>

      <div className="hero__grid">
        <span className="hero__signal" aria-hidden="true"><i /> SYSTEM / ONLINE</span>
        <div className="hero__content">
          <motion.p
            className="hero__eyebrow"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="status-dot" /> Available for meaningful engineering work
          </motion.p>

          <h1 id="hero-title" aria-label="Building software for the real world">
            <span className="hero__mask">
              <motion.span variants={line} custom={0.08} initial="hidden" animate="show">Building</motion.span>
            </span>{' '}
            <span className="hero__mask">
              <motion.span variants={line} custom={0.16} initial="hidden" animate="show">software for</motion.span>
            </span>{' '}
            <span className="hero__mask">
              <motion.span variants={line} custom={0.24} initial="hidden" animate="show">
                the <em className="hero__real-world" data-text="real world.">real world.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__intro"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.positioning}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton className="button button--primary" onClick={() => scrollToSection('work')}>
              View selected work <ArrowUpRight size={17} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton as="a" className="button button--ghost" href={`mailto:${profile.email}`}>
              Contact me <Mail size={16} aria-hidden="true" />
            </MagneticButton>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.92, duration: 0.6 }}
          >
            <span>CONNECT</span>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.figure
          className="hero__portrait"
          style={{ y: reduced ? 0 : portraitShift }}
          initial={reduced ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.28, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            ref={triggerRef}
            type="button"
            className="hero__portrait-trigger"
            onClick={() => setAnalysisOpen(true)}
            onPointerMove={handlePortraitMove}
            onPointerLeave={resetPortrait}
            onBlur={resetPortrait}
            style={{
              rotateX: reduced ? 0 : springTiltX,
              rotateY: reduced ? 0 : springTiltY,
              transformPerspective: 1000,
            }}
            aria-haspopup="dialog"
            aria-expanded={analysisOpen}
            aria-controls="case-analysis"
            aria-label={`Analyse profile of ${profile.name}`}
          >
            <span className="hero__portrait-frame">
              <img src="/108460824.png" alt={`Portrait of ${profile.name}`} width="400" height="400" />
              <span className="hero__glitch hero__glitch--red" aria-hidden="true" />
              <span className="hero__glitch hero__glitch--cyan" aria-hidden="true" />
              <span className="hero__glitch hero__glitch--slice" aria-hidden="true" />
              <span className="hero__portrait-index">01 / Software Engineer</span>
              <span className="hero__portrait-open">
                Analyse profile <ScanFace size={13} aria-hidden="true" />
              </span>
            </span>
          </motion.button>
          <figcaption>
            <span><MapPin size={12} aria-hidden="true" /> {profile.location}</span>
            <span>JavaScript · React · Node.js</span>
          </figcaption>
        </motion.figure>
      </div>

      <div className="hero__foot">
        <button className="hero__scroll" onClick={() => scrollToSection('about')}>
          <span className="hero__scroll-line" />
          SCROLL TO EXPLORE
          <ArrowDown size={13} aria-hidden="true" />
        </button>
        <span>PRODUCT THINKING · ENGINEERING DISCIPLINE · QUIET CRAFT</span>
      </div>

      <CaseAnalysisDialog open={analysisOpen} onClose={closeAnalysis} triggerRef={triggerRef} />
    </section>
  )
}
