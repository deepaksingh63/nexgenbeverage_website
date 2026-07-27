import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { stats } from '../data/siteData'
import Reveal from './Reveal'

function CountUp({ value, suffix }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const timer = setInterval(() => {
      start += Math.ceil(value / 30)
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 45)
    return () => clearInterval(timer)
  }, [value])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative -mt-16 pb-10 sm:-mt-20 lg:-mt-24 lg:pb-14">
      <div className="section-shell">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                className="rounded-[30px] border border-slate-100 bg-white px-7 py-8 shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
              >
                <p className="font-heading text-4xl font-bold tracking-tight text-brand.blue sm:text-5xl">
                  <CountUp value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-4 text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
                  {item.label}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
