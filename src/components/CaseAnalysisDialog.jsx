import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Crosshair,
  Github,
  Linkedin,
  Mail,
  ScanFace,
  ShieldCheck,
  X,
} from 'lucide-react'
import { profile } from '../data/profile.js'

const evidence = [
  { label: 'IDENTITY', value: profile.name },
  { label: 'ROLE', value: profile.title },
  ...profile.facts,
]

const ease = [0.16, 1, 0.3, 1]

export default function CaseAnalysisDialog({ open, onClose, triggerRef }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const reduced = useReducedMotion()
  const [complete, setComplete] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })

  useEffect(() => {
    if (!open || !triggerRef?.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    setOrigin({
      x: ((rect.left + rect.width / 2) / window.innerWidth) * 100,
      y: ((rect.top + rect.height / 2) / window.innerHeight) * 100,
    })
  }, [open, triggerRef])

  useEffect(() => {
    if (!open) {
      setComplete(false)
      return undefined
    }

    if (reduced) {
      setComplete(true)
      return undefined
    }

    const timer = window.setTimeout(() => setComplete(true), 1900)
    return () => window.clearTimeout(timer)
  }, [open, reduced])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__atlasLenis?.stop()

    const frame = requestAnimationFrame(() => closeRef.current?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = panelRef.current?.querySelectorAll('a[href], button:not([disabled])')
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      window.__atlasLenis?.start()
      triggerRef?.current?.focus()
    }
  }, [open, onClose, triggerRef])

  const logLines = [
    'SUBJECT LOCKED',
    'IDENTITY MATCHED',
    'DOMAIN INDEXED',
    complete ? 'PROFILE CLEARED' : 'ANALYSING…',
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="case-analysis"
          className="case-analysis"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-analysis-title"
          initial={false}
        >
          <motion.div
            className="case-analysis__backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          />

          {!reduced && (
            <>
              <motion.span
                className="case-analysis__iris"
                style={{ left: `${origin.x}%`, top: `${origin.y}%` }}
                initial={{ scale: 0, opacity: 0.85 }}
                animate={{ scale: 3.4, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
              />
              <motion.span
                className="case-analysis__ring"
                style={{ left: `${origin.x}%`, top: `${origin.y}%` }}
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 1.8, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
              />
            </>
          )}

          <motion.div
            ref={panelRef}
            className="case-analysis__panel"
            initial={reduced ? false : { opacity: 0, scale: 0.94, clipPath: 'inset(46% 0% 46% 0%)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.97, clipPath: 'inset(46% 0% 46% 0%)' }}
            transition={{
              duration: reduced ? 0 : 0.66,
              ease,
              opacity: { duration: reduced ? 0 : 0.32 },
              clipPath: { duration: reduced ? 0 : 0.6, ease },
            }}
          >
            <span className="case-frame case-frame--tl" aria-hidden="true" />
            <span className="case-frame case-frame--tr" aria-hidden="true" />
            <span className="case-frame case-frame--bl" aria-hidden="true" />
            <span className="case-frame case-frame--br" aria-hidden="true" />
            <span className="case-frame__edge case-frame__edge--top" aria-hidden="true" />
            <span className="case-frame__edge case-frame__edge--bottom" aria-hidden="true" />

            {!reduced && (
              <motion.span
                className="case-analysis__beam"
                initial={{ y: '-15%', opacity: 0 }}
                animate={{ y: '115%', opacity: [0, 1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.15, ease: 'easeInOut', times: [0, 0.12, 0.75, 1] }}
              />
            )}

            <div className="case-analysis__bar">
              <span><Crosshair size={14} aria-hidden="true" /> SUBJECT ANALYSIS / HB-001</span>
              <button ref={closeRef} onClick={onClose} aria-label="Close profile analysis">
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="case-analysis__progress-row">
              <span className="case-analysis__progress-track" aria-hidden="true">
                <motion.i
                  className="case-analysis__progress"
                  initial={reduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduced ? 0 : 1.9, ease: 'linear' }}
                />
              </span>
              <span className="case-analysis__status" aria-live="polite">
                {complete ? 'PROFILE CLEARED' : 'ANALYSING'}
              </span>
            </div>

            <div className="case-analysis__body">
              <motion.figure
                className="case-analysis__portrait"
                initial={reduced ? false : { opacity: 0, x: -18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.34, ease }}
              >
                <div className="case-portrait__frame">
                  <img src="/108460824.png" alt="" />
                  <span className="case-portrait__grid" aria-hidden="true" />
                  {!reduced && (
                    <motion.i
                      className="case-portrait__scan"
                      aria-hidden="true"
                      initial={{ y: '-110%' }}
                      animate={{ y: '110%' }}
                      transition={{ duration: 1.55, ease: 'easeInOut', delay: 0.4 }}
                    />
                  )}
                  <span className="case-portrait__corner case-portrait__corner--tl" aria-hidden="true" />
                  <span className="case-portrait__corner case-portrait__corner--tr" aria-hidden="true" />
                  <span className="case-portrait__corner case-portrait__corner--bl" aria-hidden="true" />
                  <span className="case-portrait__corner case-portrait__corner--br" aria-hidden="true" />
                  <span className="case-portrait__tag" aria-hidden="true">
                    <ScanFace size={12} /> FIG. 01 / SUBJECT
                  </span>
                  <AnimatePresence>
                    {complete && (
                      <motion.span
                        className="case-portrait__stamp"
                        initial={reduced ? false : { opacity: 0, scale: 0.86, rotate: -14 }}
                        animate={{ opacity: 1, scale: 1, rotate: -7 }}
                        exit={reduced ? undefined : { opacity: 0, scale: 0.92 }}
                        transition={{ duration: reduced ? 0 : 0.35, ease }}
                      >
                        <ShieldCheck size={13} aria-hidden="true" /> VERIFIED
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <figcaption>Visual scan · verified profile data only</figcaption>
              </motion.figure>

              <div className="case-analysis__copy">
                <motion.span
                  className="eyebrow-label"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.42 }}
                >
                  CASE PROFILE / VERIFIED SOURCE
                </motion.span>
                <motion.h2
                  id="case-analysis-title"
                  data-text={profile.name}
                  initial={reduced ? false : { opacity: 0, y: 14, filter: 'blur(9px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: reduced ? 0 : 0.58, delay: reduced ? 0 : 0.46, ease }}
                >
                  {profile.name}
                </motion.h2>
                <motion.p
                  className="case-analysis__lead"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.56, ease }}
                >
                  {profile.intro}
                </motion.p>

                <dl className="case-analysis__evidence">
                  {evidence.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={reduced ? false : { opacity: 0, x: -14, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: reduced ? 0 : 0.46,
                        delay: reduced ? 0 : 0.62 + index * 0.13,
                        ease,
                      }}
                    >
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </motion.div>
                  ))}
                </dl>

                <div className="case-analysis__log" aria-hidden="true">
                  {logLines.map((line, index) => (
                    <motion.div
                      key={line}
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : 0.5 + index * 0.36 }}
                    >
                      <i /> {line}
                    </motion.div>
                  ))}
                </div>

                <AnimatePresence>
                  {complete && (
                    <motion.div
                      className="case-analysis__result"
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: reduced ? 0 : 0.4, ease }}
                    >
                      <span className="eyebrow-label">CONTACT CHANNELS / OPEN</span>
                      <div className="case-analysis__links">
                        <a href={`mailto:${profile.email}`}>
                          <Mail size={15} aria-hidden="true" /> Email <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                        <a href={profile.linkedin} target="_blank" rel="noreferrer">
                          <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                        <a href={profile.github} target="_blank" rel="noreferrer">
                          <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="case-analysis__foot">
              <span>ESC TO CLOSE</span>
              <span>{profile.location}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
