import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import CampaignPerformance from './components/CampaignPerformance'
import FreelanceProjects from './components/FreelanceProjects'
import CreativeGallery from './components/CreativeGallery'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Skills from './components/Skills'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'

/**
 * Main Portfolio Application Entry Point
 */
export default function App() {
  return (
    <div className="portfolio-shell min-h-screen text-ink flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <CampaignPerformance />
        <FreelanceProjects />
        <CreativeGallery />
        <Experience />
        <Certificates />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
