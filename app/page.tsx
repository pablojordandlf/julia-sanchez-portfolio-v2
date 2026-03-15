import Navigation from './components/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Metrics from './sections/Metrics'
import Experience from './sections/Experience'
import CaseStudies from './sections/CaseStudies'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0F0C]">
      <Navigation />
      <Hero />
      <About />
      <Metrics />
      <Experience />
      <CaseStudies />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}
