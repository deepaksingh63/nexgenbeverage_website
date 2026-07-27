import { FiArrowUpRight, FiInstagram, FiLinkedin, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { company, navLinks, services } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="section-shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand.blue to-brand.green font-heading text-lg font-bold">
                NG
              </div>
              <div>
                <p className="font-heading text-lg font-semibold">{company.name}</p>
                <p className="text-sm text-slate-400">{company.tagline}</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              Complete turnkey solutions for water and beverage plants, from concept and plant design to commissioning and growth support.
            </p>
            <div className="flex gap-3">
              {[FiLinkedin, FiInstagram].map((Icon, index) => (
                <a
                  key={index}
                  href="/"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-brand.green hover:text-brand.green"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold">Quick Links</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              {navLinks.map((item) => (
                <Link key={item.path} to={item.path} className="flex items-center gap-2 transition hover:text-white">
                  <FiArrowUpRight size={14} />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold">Services</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              {services.slice(0, 5).map((item) => (
                <p key={item.title}>{item.title}</p>
              ))}
            </div>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold">Contact</p>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <p className="flex items-start gap-3">
                <FiPhone className="mt-1 shrink-0" />
                <span>{company.phonePrimary}</span>
              </p>
              <p className="flex items-start gap-3">
                <FiPhone className="mt-1 shrink-0" />
                <span>{company.phoneSecondary}</span>
              </p>
              <p className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0" />
                <span>{company.address}</span>
              </p>
              <p>{company.email}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-500">
          (c) 2026 NexGen Beverage Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

