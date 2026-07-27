import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, description, actions = [], dark = false }) {
  return (
    <section className={`relative overflow-hidden ${dark ? 'bg-hero-grid text-white' : 'bg-white'}`}>
      <div className={`absolute inset-0 ${dark ? 'opacity-100' : 'bg-[radial-gradient(circle_at_top_right,_rgba(89,179,40,0.15),_transparent_32%),radial-gradient(circle_at_left,_rgba(11,46,105,0.08),_transparent_30%)]'}`} />
      <div className="section-shell relative pb-16 pt-36 sm:pb-20 sm:pt-40">
        <Reveal className="max-w-3xl">
          <span className={`${dark ? 'inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand.green' : 'eyebrow'}`}>
            {eyebrow}
          </span>
          <h1 className={`mt-6 font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl ${dark ? 'text-white' : 'text-slate-950'}`}>
            {title}
          </h1>
          <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${dark ? 'text-slate-200' : 'text-slate-600'}`}>
            {description}
          </p>
          {actions.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {actions.map((action) =>
                action.variant === 'ghost' ? (
                  <Link key={action.label} to={action.to} className={dark ? 'inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10' : 'ghost-button'}>
                    {action.label}
                  </Link>
                ) : (
                  <Link key={action.label} to={action.to} className="cta-button">
                    {action.label}
                  </Link>
                ),
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
