import processVideo from '../assets/factory-process-video.mp4'
import { processSteps } from '../data/siteData'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'

export default function Process() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div>
            <SectionIntro
              eyebrow="Our Process"
              title="A structured journey from consultation to production."
              copy="Each phase is aligned with commercial readiness, utility planning, process optimization and reliable execution on site."
            />
            <div className="mt-10 space-y-4">
              {processSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-brand.blue text-sm font-bold text-white">{index + 1}</div>
                  <p className="font-heading text-lg font-semibold text-slate-900">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="panel overflow-hidden p-4">
            <div className="overflow-hidden rounded-[24px] bg-slate-950 shadow-[0_20px_60px_rgba(2,12,27,0.18)]">
              <video
                className="h-full w-full rounded-[24px] object-cover"
                src={processVideo}
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
