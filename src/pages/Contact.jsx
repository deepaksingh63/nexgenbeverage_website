import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import ContactForm from '../components/ContactForm'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { company, visuals } from '../data/siteData'

const contactCards = [
  { icon: FiPhone, label: 'Call Us', value: `${company.phonePrimary} / ${company.phoneSecondary}` },
  { icon: FiMail, label: 'Email', value: company.email },
  { icon: FiMapPin, label: 'Address', value: company.address },
  { icon: FiClock, label: 'Working Hours', value: 'Mon - Sat | 9:00 AM - 7:00 PM' },
]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact | NexGen Beverage Solutions"
        description="Get in touch with NexGen Beverage Solutions for beverage plant consultation, quotations and turnkey setup support."
        path="/contact"
      />
      <PageHero
        dark
        eyebrow="Contact"
        title="Let’s discuss your plant setup, expansion or production upgrade."
        description="Share your requirement and our team will guide you on the best-fit turnkey solution, machinery stack and execution path."
      />

      <section className="section-shell py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="space-y-6">
              <div className="panel overflow-hidden">
                <div className="bg-slate-950 p-5">
                  <img src={visuals.contact} alt="Contact pattern" className="w-full rounded-[22px]" />
                </div>
                <div className="grid gap-4 p-6">
                  {contactCards.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label} className="rounded-2xl bg-slate-50 p-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand.blue text-white">
                            <Icon size={18} />
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand.green">{item.label}</p>
                            <p className="mt-1 text-sm text-slate-700">{item.value}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="panel overflow-hidden p-2">
                <iframe
                  title="NexGen location"
                  src="https://www.google.com/maps?q=Gorakhpur%20Uttar%20Pradesh%20India&z=12&output=embed"
                  className="h-[320px] w-full rounded-[24px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
