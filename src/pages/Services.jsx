import FactoryProcessShowcase from '../components/FactoryProcessShowcase'
import { services } from '../data/siteData'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'

export default function Services() {
  return (
    <>
      <Seo
        title="Services | NexGen Beverage Solutions"
        description="Explore NexGen services including consultancy, plant design, installation, automation, commissioning and AMC support."
        path="/services"
      />
      <PageHero
        dark
        eyebrow="Services"
        title="Consulting, engineering and execution services for every stage of plant setup."
        description="Our services are designed to move beverage businesses from idea to stable production with clear technical support throughout the lifecycle."
        actions={[{ label: 'Get Quote', to: '/contact' }]}
      />

      <FactoryProcessShowcase />

      <section className="section-shell py-20 sm:py-24">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <div className="panel h-full p-7">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand.blue/5 text-brand.blue">
                    <Icon size={26} />
                  </div>
                  <h2 className="mt-6 font-heading text-2xl font-semibold text-slate-950">{service.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                  <button type="button" className="mt-6 text-sm font-semibold text-brand.green">
                    Read More
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
