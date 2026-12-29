import Preloader from '@/components/sections/Preloader'
import Hero from '@/components/sections/Hero'
import Work from '@/components/sections/Work'
import TechStack from '@/components/sections/TechStack'
import Services from '@/components/sections/Services'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Preloader />
      <main id="top">
        <Hero />
        <Work />
        <TechStack />
        <Services />
        <About />
        <Contact />
      </main>
    </>
  )
}
