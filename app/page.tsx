import SiteHeader from '../components/layout/SiteHeader'
import Hero from '../components/hero/Hero'
import About from '../components/sections/About'
import Experience from '../components/sections/Experience'
import Inscription from '../components/inscription/Inscription'
import StatusCheck from '../components/inscription/StatusCheck'
import Contact from '../components/sections/Contact'
import Footer from '../components/footer/Footer'

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <About />
        <Experience />
        <Inscription />
        <StatusCheck />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
