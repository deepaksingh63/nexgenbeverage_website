import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiArrowRight, FiCompass, FiSettings, FiTrendingUp, FiUsers } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { visuals } from '../data/siteData'

const features = [
  { title: 'Expert Design', icon: FiCompass },
  { title: 'Smart Setup', icon: FiSettings },
  { title: 'Efficient Production', icon: FiUsers },
  { title: 'Sustainable Growth', icon: FiTrendingUp },
]

export default function Hero() {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 18,
  })
  const imageY = useSpring(useTransform(pointerY, [-0.5, 0.5], [16, -16]), {
    stiffness: 100,
    damping: 20,
  })

  useEffect(() => {
    const onMove = (event) => {
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5
      pointerX.set(x)
      pointerY.set(y)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [pointerX, pointerY])

  return (
    <section className="relative overflow-hidden bg-[#071A2F] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(34,102,205,0.24),transparent_28%),radial-gradient(circle_at_78%_20%,rgba(89,179,40,0.16),transparent_24%),linear-gradient(120deg,#041120_0%,#071A2F_48%,#06172A_100%)]" />
      <div className="absolute inset-x-0 top-[108px] hidden border-t border-white/8 lg:block" />
      <div className="absolute left-[-12%] top-[22%] h-64 w-64 rounded-full bg-brand.blue/20 blur-3xl" />
      <div className="absolute right-[4%] top-[16%] h-72 w-72 rounded-full bg-brand.green/10 blur-3xl" />

      <div className="section-shell relative grid min-h-[760px] items-center gap-12 pb-24 pt-28 md:min-h-[840px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:pb-28 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="relative z-10 max-w-[38rem]"
        >
          <div className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-5 py-2.5 backdrop-blur-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/90">
              Complete Turnkey Solutions
            </span>
          </div>

          <h1 className="mt-7 font-heading text-[2.8rem] font-extrabold leading-[0.94] tracking-[-0.04em] text-white sm:text-[4.2rem] lg:text-[5rem] xl:text-[5.6rem]">
            Complete Turnkey Solutions
            <span className="block text-white">for</span>
            <span className="block text-brand.green">Water &</span>
            <span className="block text-brand.green">Beverage Plants</span>
          </h1>

          <p className="mt-7 max-w-[36rem] text-base leading-8 text-slate-200 sm:text-lg">
            From concept to commercial production, we design, manufacture, install and commission complete beverage plants with advanced automation, high efficiency and long-term support.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex min-w-[230px] items-center justify-center gap-3 rounded-[18px] bg-brand.green px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(89,179,40,0.34)] transition duration-300 hover:-translate-y-1 hover:brightness-110 sm:text-base"
            >
              Get Free Consultation
              <FiArrowRight />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-w-[220px] items-center justify-center gap-3 rounded-[18px] border border-white/18 bg-white/4 px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(2,12,27,0.18)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/8 sm:text-base"
            >
              Explore Services
              <FiArrowRight />
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 + index * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  className="rounded-[24px] border border-white/10 bg-white/6 px-4 py-5 shadow-[0_18px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl border border-brand.blue/40 bg-brand.blue/10 text-brand.green">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm font-semibold leading-6 text-white">{item.title}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut', delay: 0.12 }}
          style={{ rotateX, rotateY }}
          className="relative perspective-[1600px]"
        >
          <div className="absolute -inset-4 rounded-[48px] bg-[radial-gradient(circle_at_center,rgba(36,108,220,0.24),transparent_54%)] blur-2xl" />
          <div className="absolute -right-4 top-4 hidden h-[82%] w-[88%] rounded-bl-[280px] rounded-tl-[280px] rounded-tr-[40px] border-l-[4px] border-t-[4px] border-brand.green/80 lg:block" />
          <div className="absolute -right-2 top-8 hidden h-[80%] w-[86%] rounded-bl-[280px] rounded-tl-[280px] rounded-tr-[40px] border-l-[2px] border-t-[2px] border-brand.blue/90 lg:block" />

          <motion.div
            style={{ y: imageY }}
            className="relative overflow-hidden rounded-[40px] border border-white/12 bg-white/6 p-3 shadow-[0_35px_90px_rgba(0,0,0,0.38)] backdrop-blur-xl lg:rounded-l-[180px] lg:rounded-r-[40px]"
          >
            <div className="relative overflow-hidden rounded-[32px] lg:rounded-l-[160px] lg:rounded-r-[32px]">
              <img
                src={visuals.hero}
                alt="Premium industrial beverage plant"
                className="h-[360px] w-full object-cover object-center sm:h-[440px] lg:h-[620px]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,32,0.08)_0%,rgba(4,17,32,0.06)_34%,rgba(4,17,32,0.24)_70%,rgba(4,17,32,0.46)_100%)]" />
              <div className="absolute inset-y-0 left-0 hidden w-[18%] bg-[linear-gradient(90deg,rgba(7,26,47,0.95)_0%,rgba(7,26,47,0.6)_48%,rgba(7,26,47,0)_100%)] lg:block" />
            </div>

            <div className="absolute bottom-5 left-5 right-5 hidden rounded-[24px] border border-white/10 bg-[#08172b]/70 p-5 backdrop-blur-xl lg:flex lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand.green">Focused On Growth</p>
                <p className="mt-2 max-w-sm font-heading text-2xl font-semibold text-white">
                  Concept to commercial production with modern automation.
                </p>
              </div>
              <div className="max-w-xs rounded-[20px] bg-white/6 px-4 py-4 text-sm leading-7 text-slate-200">
                Trusted for beverage setup, water bottling lines, process automation and long-term support.
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
