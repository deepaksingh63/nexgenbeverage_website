import { FiCheckCircle } from 'react-icons/fi'
import { whyChooseUs } from '../data/siteData'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Why Choose Us"
          title="A long-term engineering partner, not just an equipment vendor."
          copy="NexGen is built to support ambitious beverage businesses with end-to-end accountability, clear execution and production-first thinking."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {whyChooseUs.map((item, index) => (
            <Reveal key={item} delay={index * 0.07}>
              <div className="panel flex items-start gap-4 px-6 py-6">
                <div className="mt-1 text-brand.green">
                  <FiCheckCircle size={22} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-slate-950">{item}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Carefully planned systems and responsive support that protect timelines, quality and budget.
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
