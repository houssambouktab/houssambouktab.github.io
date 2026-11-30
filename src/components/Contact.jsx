import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        index="06"
        eyebrow="Contact"
        title="Have a problem"
        accent="worth solving?"
        description="If you are building a product that needs thoughtful architecture and solid engineering, I would like to hear about it."
        meta="GET IN TOUCH"
      />

      <Reveal className="contact__panel">
        <a className="contact__email" href={`mailto:${profile.email}`}>
          <span>{profile.email}</span>
          <ArrowUpRight size={32} strokeWidth={1.3} aria-hidden="true" />
        </a>

        <div className="contact__details">
          <p>
            I work with teams that care about the decisions behind the product — not just the interface on top of it.
            Tell me what you are building and where the friction is.
          </p>
          <div className="contact__links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} aria-hidden="true" /> Email <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
