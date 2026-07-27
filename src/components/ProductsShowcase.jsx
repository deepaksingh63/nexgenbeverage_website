import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { featuredProducts } from '../data/siteData'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'

function ProductCard({ item }) {
  return (
    <div className="panel h-full overflow-hidden p-0">
      <div className="overflow-hidden rounded-t-[28px] bg-slate-100">
        <img src={item.image} alt={item.title} className="h-56 w-full object-cover sm:h-64" loading="lazy" />
      </div>
      <div className="p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand.green">{item.label}</p>
        <h3 className="mt-3 font-heading text-2xl font-semibold text-slate-950">{item.title}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
        <div className="mt-5 rounded-2xl bg-brand.blue px-4 py-3 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-200">Capacity</p>
          <p className="mt-2 font-semibold">{item.capacity}</p>
        </div>
        <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand.blue">
          Get Quote
          <FiArrowRight />
        </Link>
      </div>
    </div>
  )
}

export default function ProductsShowcase() {
  return (
    <section className="section-shell py-20 sm:py-24">
      <SectionIntro
        eyebrow="Featured Products"
        title="Production systems built for purity, throughput and dependable uptime."
        copy="Our product range covers the essential building blocks for modern water, juice and carbonated beverage operations."
      />

      <div className="mt-12 hidden gap-6 md:grid xl:grid-cols-3">
        {featuredProducts.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.07}>
            <ProductCard item={item} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12 md:hidden">
        <Swiper modules={[Autoplay]} spaceBetween={18} slidesPerView={1.08} autoplay={{ delay: 2800 }}>
          {featuredProducts.map((item) => (
            <SwiperSlide key={item.title}>
              <ProductCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
