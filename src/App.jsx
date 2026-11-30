import Ambient from './components/Ambient.jsx'
import CursorReticle from './components/CursorReticle.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import StackStrip from './components/StackStrip.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Work from './components/Work.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Ambient />
      <CursorReticle />
      <Nav />
      <main id="main">
        <Hero />
        <StackStrip />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
