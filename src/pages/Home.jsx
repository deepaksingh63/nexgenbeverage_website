import CtaSection from '../components/CtaSection'
import Expertise from '../components/Expertise'
import Hero from '../components/Hero'
import Process from '../components/Process'
import ProductsShowcase from '../components/ProductsShowcase'
import Seo from '../components/Seo'
import Stats from '../components/Stats'
import WhyChooseUs from '../components/WhyChooseUs'

export default function Home() {
  return (
    <>
      <Seo
        title="NexGen Beverage Solutions | Turnkey Water & Beverage Plants"
        description="Premium turnkey solutions for water and beverage plants, including design, machinery, installation, commissioning and support."
        path="/"
      />
      <Hero />
      <Stats />
      <Expertise />
      <Process />
      <ProductsShowcase />
      <WhyChooseUs />
      <CtaSection />
    </>
  )
}
