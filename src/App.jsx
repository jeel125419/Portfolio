import { Navbar } from './components/layout/Navbar.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { Hero } from './sections/Hero.jsx'
import { FeaturedProjects } from './sections/FeaturedProjects.jsx'
import { MachineLearning } from './sections/MachineLearning.jsx'
import { MoreProjects } from './sections/MoreProjects.jsx'
import { Skills } from './sections/Skills.jsx'
import { About } from './sections/About.jsx'
import { Contact } from './sections/Contact.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <FeaturedProjects />
        <MachineLearning />
        <MoreProjects />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
