import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile.js'
import { scrollToSection } from '../hooks/useSmoothScroll.js'

const sections = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'work', label: 'Work', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (id) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="nav">
      <button className="nav__brand" onClick={() => go('top')} aria-label="Back to top">
        <span className="nav__brand-mark">HB<span>.</span></span>
        <span className="nav__brand-meta">
          <span>{profile.name}</span>
          <span>{profile.title}</span>
        </span>
      </button>

      <nav className="nav__links" aria-label="Primary navigation">
        {sections.map((section) => (
          <button key={section.id} onClick={() => go(section.id)}>
            <span>{section.index}</span>
            {section.label}
          </button>
        ))}
      </nav>

      <div className="nav__right">
        <span className="nav__location">Morocco · Remote collaboration</span>
        <button
          className="nav__menu"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            className="nav__mobile"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {sections.map((section) => (
              <button key={section.id} onClick={() => go(section.id)}>
                <span>{section.index}</span>
                {section.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
