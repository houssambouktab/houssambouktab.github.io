import { certification, education, languages } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Education() {
  return (
    <section className="section education" id="education" aria-labelledby="education-title">
      <SectionHeading
        id="education-title"
        index="05"
        eyebrow="Education & foundations"
        title="The foundation"
        accent="under the work."
        description="Formal training, languages and continued learning — presented exactly as supplied, without added dates or institutions."
        meta="COMPLETED"
      />

      <div className="education__grid">
        <Reveal className="education__degrees">
          {education.map((item) => (
            <article className="degree" key={item.id}>
              <span className="degree__status">{item.status}</span>
              <h3>{item.degree}</h3>
              <p className="degree__school">{item.school}</p>
              <p className="degree__period">{item.period}</p>
            </article>
          ))}
        </Reveal>

        <Reveal className="education__side" delay={0.1}>
          <div className="education__block">
            <span className="education__label">LANGUAGES</span>
            <ul className="language-list">
              {languages.map((language) => (
                <li key={language.name}>
                  <strong>{language.name}</strong>
                  <span>{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="education__block">
            <span className="education__label">CERTIFICATION</span>
            <div className="certificate">
              <strong>{certification.title}</strong>
              <p>{certification.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
