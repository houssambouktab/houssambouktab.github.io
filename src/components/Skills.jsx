import { skillGroups } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        index="04"
        eyebrow="Technical skills"
        title="A stack chosen"
        accent="for the problem."
        description="Technologies organized by engineering discipline. No invented scores — just the tools and areas supported by real work."
        meta="BY DISCIPLINE"
      />

      <div className="skills__grid">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={(index % 2) * 0.08}>
            <article className="skill-group">
              <div className="skill-group__head">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{group.title}</h3>
              </div>
              <p className="skill-group__description">{group.description}</p>
              <ul className="skill-group__items">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
