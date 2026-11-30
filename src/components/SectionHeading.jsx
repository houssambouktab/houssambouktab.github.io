import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'

export default function SectionHeading({ id, index, eyebrow, title, accent, description, meta }) {
  const reduced = useReducedMotion()

  return (
    <Reveal className="section-heading">
      <div className="section-heading__top">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__eyebrow">{eyebrow}</span>
        <span className="section-heading__rule">
          <motion.i
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={reduced ? undefined : { scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </span>
        {meta && <span className="section-heading__meta">{meta}</span>}
      </div>
      <div className="section-heading__body">
        <h2 id={id}>
          {title} <em>{accent}</em>
        </h2>
        {description && <p>{description}</p>}
      </div>
    </Reveal>
  )
}
