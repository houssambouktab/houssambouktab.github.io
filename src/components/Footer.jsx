import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile.js'
import { scrollToSection } from '../hooks/useSmoothScroll.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__identity">
          <span className="footer__mark">HB<span>.</span></span>
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.title} · {profile.location}</span>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <button onClick={() => scrollToSection('about')}>About</button>
          <button onClick={() => scrollToSection('experience')}>Experience</button>
          <button onClick={() => scrollToSection('work')}>Work</button>
          <button onClick={() => scrollToSection('skills')}>Skills</button>
          <button onClick={() => scrollToSection('education')}>Education</button>
        </nav>

        <div className="footer__social">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} {profile.name}. Built with intent.</span>
        <button onClick={() => scrollToSection('top')}>
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
