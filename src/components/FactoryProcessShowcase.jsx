import { useEffect, useState } from 'react'
import { FiCheckCircle, FiPlay, FiShield, FiTool, FiDroplet, FiPackage } from 'react-icons/fi'
import { company, visuals } from '../data/siteData'
import Reveal from './Reveal'

const scenes = [
  {
    title: 'Water Treatment & Filtration',
    description: 'Raw water goes through multi-stage filtration, RO treatment and mineral balance checks before production starts.',
    icon: FiDroplet,
    stamp: 'Stage 01',
  },
  {
    title: 'Bottle Washing & Filling',
    description: 'Bottles are rinsed, filled and capped on controlled lines to maintain hygiene and consistent output.',
    icon: FiTool,
    stamp: 'Stage 02',
  },
  {
    title: 'Quality Check & Inspection',
    description: 'Every batch is inspected for clarity, sealing, fill level and packaging quality before market dispatch.',
    icon: FiShield,
    stamp: 'Stage 03',
  },
  {
    title: 'Packing & Ready Dispatch',
    description: 'Final bottles are labelled, packed and prepared for retail, wholesale and bulk order supply chains.',
    icon: FiPackage,
    stamp: 'Stage 04',
  },
]

export default function FactoryProcessShowcase() {
  const [activeScene, setActiveScene] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveScene((current) => (current + 1) % scenes.length)
    }, 2600)

    return () => window.clearInterval(timer)
  }, [])

  const currentScene = scenes[activeScene]
  const ActiveIcon = currentScene.icon
  const whatsappHref = `https://wa.me/${company.phonePrimary.replace(/\D/g, '')}?text=${encodeURIComponent('Hello NexGen, mujhe service page par dikhaye gaye factory process ke baare mein aur details chahiye.')}`

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <div>
            <span className="eyebrow">Factory Process Video</span>
            <h2 className="section-title mt-6">Yahan dikh raha hai ki product factory mein kaise ready hota hai.</h2>
            <p className="section-copy mt-5">
              Is walkthrough section mein raw water treatment se lekar bottling, inspection, quality check aur dispatch tak ka flow clear tarike se explain kiya gaya hai.
            </p>

            <div className="mt-8 space-y-4">
              {scenes.map((scene, index) => {
                const Icon = scene.icon
                const isActive = index === activeScene
                return (
                  <div
                    key={scene.title}
                    className={`rounded-[24px] border px-5 py-5 transition ${
                      isActive
                        ? 'border-brand.blue bg-slate-950 text-white shadow-panel'
                        : 'border-slate-200 bg-slate-50 text-slate-900'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`grid h-12 w-12 place-items-center rounded-2xl ${
                          isActive ? 'bg-white/10 text-brand.green' : 'bg-brand.blue/5 text-brand.blue'
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${isActive ? 'text-brand.green' : 'text-brand.green'}`}>
                          {scene.stamp}
                        </p>
                        <h3 className="mt-2 font-heading text-xl font-semibold">{scene.title}</h3>
                        <p className={`mt-2 text-sm leading-7 ${isActive ? 'text-slate-200' : 'text-slate-600'}`}>
                          {scene.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel overflow-hidden p-4">
            <div className="rounded-[30px] bg-slate-950 p-4 text-white">
              <div className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand.green">Process Walkthrough</p>
                  <p className="mt-1 text-sm text-slate-300">Factory making, inspection and quality control overview</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  <FiPlay size={14} />
                  Auto Preview
                </div>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br from-slate-900 via-brand.blue to-slate-900">
                <img src={visuals.process} alt="Factory process preview" className="h-[360px] w-full object-cover opacity-70 sm:h-[430px]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.15),rgba(2,6,23,0.72))]" />

                <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-4">
                  <div className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur">
                    {currentScene.stamp}
                  </div>
                  <div className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand.green backdrop-blur">
                    Live Process View
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="rounded-[24px] border border-white/10 bg-black/35 p-5 backdrop-blur-md">
                    <div className="flex items-start gap-4">
                      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-brand.green">
                        <ActiveIcon size={24} />
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl font-semibold text-white">{currentScene.title}</h3>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-200">{currentScene.description}</p>
                      </div>
                    </div>

                    <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-brand.green transition-all duration-700"
                        style={{ width: `${((activeScene + 1) / scenes.length) * 100}%` }}
                      />
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200">
                        Bottle hygiene, fill level, sealing and label alignment are checked before packing.
                      </div>
                      <div className="rounded-2xl bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200">
                        Team can also share real factory video on WhatsApp for client discussion and sales presentation.
                      </div>
                    </div>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="cta-button mt-6 inline-flex gap-2"
                    >
                      Ask for Real Factory Video
                      <FiCheckCircle />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
