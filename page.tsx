import Hero from '@/components/home/Hero'
import Services from '@/components/home/Services'
import Portfolio from '@/components/home/Portfolio'
import Process from '@/components/home/Process'
import Testimonials from '@/components/home/Testimonials'
import CTA from '@/components/home/CTA'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <CTA />
    </main>
  )
}
