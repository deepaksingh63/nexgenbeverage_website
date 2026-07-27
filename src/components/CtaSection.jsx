import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function CtaSection() {
  return (
    <section className="section-shell py-20 sm:py-24">
      <Reveal>
        <div className="overflow-hidden rounded-[36px] bg-hero-grid px-8 py-12 text-white shadow-panel sm:px-12 lg:px-16 lg:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand.green">Ready To Build Your Beverage Plant?</p>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Let’s engineer a production setup that is efficient, scalable and commercially ready.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-200">
                Talk to our team about plant design, machinery configuration, commissioning support or a complete turnkey rollout.
              </p>
            </div>
            <Link to="/contact" className="cta-button w-fit">
              Contact Us
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
