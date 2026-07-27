import { useEffect, useState } from 'react'
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi'
import { FiArrowRight } from 'react-icons/fi'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/siteData'
import referenceLogo from '../assets/reference-logo.png'

function BrandMark({ dark = false }) {
  if (dark) {
    return (
      <Link to="/" className="shrink-0">
        <img src={referenceLogo} alt="NexGen Beverage Solutions" className="h-[72px] w-auto lg:h-[82px]" />
      </Link>
    )
  }

  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(135deg,#0B2E69,#59B328)] text-lg font-extrabold text-white shadow-[0_14px_30px_rgba(0,0,0,0.18)]">
        NG
      </div>
      <div>
        <p className="font-heading text-2xl font-extrabold uppercase leading-none tracking-wide text-slate-950">NexGen</p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-slate-500">Beverage Solutions</p>
      </div>
    </Link>
  )
}

export default function Navbar() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  const isHome = location.pathname === '/'
  const darkHomeNav = isHome

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        darkHomeNav
          ? 'bg-[#031228]/96 py-3 backdrop-blur-md'
          : isScrolled
            ? 'bg-white/95 py-3 shadow-lg shadow-slate-900/5 backdrop-blur-xl'
            : 'bg-white/92 py-3 backdrop-blur-xl'
      }`}
    >
      <div className="section-shell flex items-center justify-between gap-4 xl:gap-8">
        <BrandMark dark={darkHomeNav} />

        <nav className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative py-2 text-[1.05rem] font-semibold transition ${
                  darkHomeNav
                    ? isActive
                      ? 'text-[#59B328]'
                      : 'text-white hover:text-[#59B328]'
                    : isActive
                      ? 'text-[#0B2E69]'
                      : 'text-slate-700 hover:text-[#0B2E69]'
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative inline-flex flex-col items-center gap-2">
                  {link.name}
                  {isActive && <span className={`h-0.5 w-12 rounded-full ${darkHomeNav ? 'bg-[#59B328]' : 'bg-[#0B2E69]'}`} />}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex min-w-[190px] items-center justify-center gap-3 rounded-full bg-[#59B328] px-8 py-4 text-xl font-semibold text-white shadow-[0_14px_34px_rgba(89,179,40,0.28)] transition hover:brightness-110"
          >
            Get Quote
            <FiArrowRight />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${
            darkHomeNav ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-900'
          }`}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="section-shell mt-3 lg:hidden">
          <div className={`rounded-[28px] border p-4 shadow-panel ${darkHomeNav ? 'border-white/10 bg-[#081a37]' : 'border-white/60 bg-white'}`}>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-medium ${
                      darkHomeNav
                        ? isActive
                          ? 'bg-[#59B328] text-white'
                          : 'bg-white/5 text-white'
                        : isActive
                          ? 'bg-[#0B2E69] text-white'
                          : 'bg-slate-50 text-slate-700'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link to="/contact" className="cta-button mt-2 justify-center gap-2">
                Get Quote
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
