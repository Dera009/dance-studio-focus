import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { WhatsAppButton } from './components/layout/WhatsAppButton'
import { Hero } from './components/sections/Hero'
import { DanceStyles } from './components/sections/DanceStyles'
import { About } from './components/sections/About'
import { Instructors } from './components/sections/Instructors'
import { Schedule } from './components/sections/Schedule'
import { WhyFocus } from './components/sections/WhyFocus'
import { Gallery } from './components/sections/Gallery'
import { Testimonials } from './components/sections/Testimonials'
import { FinalCta } from './components/sections/FinalCta'
import { Contact } from './components/sections/Contact'
import { useLenis } from './lib/useLenis'

function App() {
  useLenis()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DanceStyles />
        <About />
        <Instructors />
        <Schedule />
        <WhyFocus />
        <Gallery />
        <Testimonials />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
