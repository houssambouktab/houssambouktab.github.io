import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        index="01"
        eyebrow="About me"
        title="Engineering,"
        accent="not just code."
        description={profile.about.lead}
        meta="PROFILE / MOROCCO"
      />

      <div className="about__grid">
        <Reveal className="about__copy">
          <span className="about__label">PROFESSIONAL SUMMARY</span>
          {profile.about.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'about__lead' : ''}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal className="about__principles" delay={0.1}>
          <span className="about__label">HOW I WORK</span>
          {profile.principles.map((principle) => (
            <div className="principle" key={principle.number}>
              <span>{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal className="about__facts" delay={0.16}>
        {profile.facts.map((fact) => (
          <div key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
