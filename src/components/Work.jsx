import { ArrowUpRight } from 'lucide-react'
import { scrollToSection } from '../hooks/useSmoothScroll.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        index="03"
        eyebrow="Selected work"
        title="The archive is"
        accent="being built."
        description="Case studies are intentionally not published until the problem, architecture and decisions behind them can be documented properly."
        meta="ARCHIVE / 00"
      />

      <Reveal className="work__statement">
        <span className="eyebrow-label">00 / IN PREPARATION</span>
        <div className="work__statement-main">
          <p>
            Real work deserves a real <em>case profile</em> — not a logo wall.
          </p>
          <span className="work__radar" aria-hidden="true">
            <i />
            <i />
            <b />
          </span>
        </div>
      </Reveal>

      <Reveal className="work__index" delay={0.08}>
        <div className="work__index-head">
          <span>INDEX</span>
          <span>DISCIPLINE</span>
          <span>STATUS</span>
        </div>
        <div className="work__index-row">
          <span>00</span>
          <strong>Full-stack engineering</strong>
          <span>In preparation</span>
        </div>
        <p className="work__index-empty">
          Verified projects will be added here when they are ready to be shown with approved visuals and truthful detail.
        </p>
      </Reveal>

      <Reveal className="work__next" delay={0.14}>
        <p>
          Until then, the experience timeline above documents the systems, stacks and environments behind the work.
        </p>
        <button className="button button--ghost" onClick={() => scrollToSection('experience')}>
          Back to experience <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </Reveal>
    </section>
  )
}
