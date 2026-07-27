import { achievements, timeline, values } from '../data/siteData'
import aboutSectionVideo from '../assets/about-section-video.mp4'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import SectionIntro from '../components/SectionIntro'
import Stats from '../components/Stats'

export default function About() {
  return (
    <>
      <Seo
        title="About NexGen Beverage Solutions"
        description="Learn about NexGen Beverage Solutions, our mission, values and delivery approach for modern beverage manufacturing plants."
        path="/about"
      />
      <PageHero
        dark
        eyebrow="About NexGen"
        title="Built to translate beverage manufacturing ambition into operational reality."
        description="NexGen Beverage Solutions supports entrepreneurs and established businesses with complete turnkey execution for water and beverage plants."
        actions={[
          { label: 'Explore Services', to: '/services' },
          { label: 'Contact Us', to: '/contact', variant: 'ghost' },
        ]}
      />

      <section className="section-shell py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div>
              <SectionIntro
                eyebrow="Company Story"
                title="A consultancy-first team with execution strength on the ground."
                copy="From concept planning and machinery selection to installation and commercial production support, our work is designed to reduce friction for beverage businesses that want clarity, speed and dependable outcomes."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="panel p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand.green">Mission</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Deliver cost-effective, innovative and reliable turnkey solutions through expert guidance and advanced technology.
                  </p>
                </div>
                <div className="panel p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand.green">Vision</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Become the most trusted and growth-oriented beverage plant consultancy partner in India.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="panel overflow-hidden p-4">
              <div className="overflow-hidden rounded-[24px] bg-slate-950">
                <video
                  src={aboutSectionVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="h-full w-full rounded-[24px] object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Stats />

      <section className="bg-white py-20 sm:py-24">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Core Values"
            title="The principles behind every consulting recommendation and on-site decision."
            copy="Our team brings operational discipline, transparency and support-oriented thinking to every project."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {values.map((value, index) => (
              <Reveal key={value} delay={index * 0.07}>
                <div className="panel px-5 py-8 text-center">
                  <p className="font-heading text-xl font-semibold text-slate-950">{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-24">
        <SectionIntro
          eyebrow="Milestones"
          title="A growth path shaped by execution, expansion and long-term client relationships."
          copy="We continue to evolve our capability across automation, commissioning and post-installation support."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {timeline.map((item, index) => (
            <Reveal key={item.year} delay={index * 0.08}>
              <div className="panel flex gap-5 p-6">
                <div className="rounded-2xl bg-brand.blue px-4 py-3 font-heading text-xl font-bold text-white">{item.year}</div>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white sm:py-24">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Achievements"
            title="Numbers that reflect delivery depth and trust."
            copy="We measure success by project outcomes, client continuity and responsive support after commissioning."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {achievements.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08}>
                <div className="rounded-[28px] border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-sm">
                  <p className="font-heading text-4xl font-bold text-brand.green">
                    {item.value}
                    {item.suffix}
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-300">{item.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
