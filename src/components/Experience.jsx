import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MapPin, Minus, Plus } from 'lucide-react'
import { experience } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  const [openId, setOpenId] = useState(experience[0].id)
  const reduced = useReducedMotion()

  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        index="02"
        eyebrow="Experience"
        title="The work"
        accent="behind the title."
        description="Four environments, one direction: understand the problem, make the right technical decisions, and deliver software that can be maintained."
        meta="2018 — 2024"
      />

      <div className="timeline">
        {experience.map((job, index) => {
          const open = openId === job.id
          return (
            <Reveal key={job.id} delay={index * 0.06}>
              <article className={`job ${open ? 'job--open' : ''}`}>
                <div className="job__rail" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <i />
                </div>

                <div className="job__body">
                  <button
                    className="job__toggle"
                    onClick={() => setOpenId(open ? null : job.id)}
                    aria-expanded={open}
                    aria-controls={`job-${job.id}`}
                  >
                    <div className="job__meta">
                      <span className="job__period">{job.period}</span>
                      <span className="job__duration">{job.duration}</span>
                    </div>
                    <div className="job__title">
                      <span className="job__context">{job.context}</span>
                      <h3>{job.role}</h3>
                      <p>
                        <strong>{job.company}</strong>
                        <span><MapPin size={12} aria-hidden="true" /> {job.location}</span>
                      </p>
                    </div>
                    <span className="job__icon" aria-hidden="true">
                      {open ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`job-${job.id}`}
                        className="job__detail"
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="job__summary">{job.summary}</p>
                        <ul>
                          {job.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <div className="job__stack">
                          {job.stack.map((tool) => <span key={tool}>{tool}</span>)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
