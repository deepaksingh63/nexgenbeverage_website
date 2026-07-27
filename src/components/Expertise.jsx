import { motion } from 'framer-motion'
import { expertise } from '../data/siteData'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'

export default function Expertise() {
  return (
    <section className="section-shell py-20 sm:py-24">
      <SectionIntro
        eyebrow="Our Expertise"
        title="Strategic engineering support across the full plant lifecycle."
        copy="We blend plant planning, machinery intelligence and field execution into one coordinated delivery model that reduces risk and accelerates launch."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {expertise.map((item, index) => {
          const Icon = item.icon
          return (
            <Reveal key={item.title} delay={index * 0.08}>
              <motion.div whileHover={{ y: -10 }} className="panel h-full p-7">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand.blue/5 text-brand.blue">
                  <Icon size={26} />
                </div>
                <h3 className="mt-6 font-heading text-2xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
