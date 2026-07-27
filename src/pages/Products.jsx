import { useMemo, useState } from 'react'
import { FiArrowRight, FiDroplet, FiShoppingBag } from 'react-icons/fi'
import { company, products } from '../data/siteData'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'

const categories = ['All', 'Water', 'Soft Drinks']

function buildWhatsappLink(product, size) {
  const message = `Hello NexGen, mujhe ${product.title} order karna hai. Required size: ${size}. Kripya price aur minimum order quantity share kariye.`
  return `https://wa.me/${company.phonePrimary.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = useMemo(() => {
    return activeCategory === 'All' ? products : products.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <Seo
        title="Products | NexGen Beverage Solutions"
        description="Order NexGen packaged water and soft drinks including water, jeera masala, mango juice, cola classic and lemon fizz."
        path="/products"
      />
      <PageHero
        eyebrow="Products"
        title="Packaged water and soft drinks ready for retail, bulk supply and direct order."
        description="Choose your product, select the bottle size or liter requirement, and send your order directly on WhatsApp for quick response."
        actions={[
          { label: 'Order on WhatsApp', to: '/contact' },
          { label: 'Talk to Team', to: '/contact', variant: 'ghost' },
        ]}
      />

      <section className="section-shell py-16 sm:py-20">
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition sm:px-5 sm:py-3 ${
                activeCategory === category ? 'bg-brand.blue text-white' : 'bg-white text-slate-700 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.title} delay={index * 0.06}>
              <div className="panel h-full overflow-hidden p-0">
                <div className={`bg-gradient-to-br ${product.accent} p-4 sm:p-5`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="mx-auto h-44 w-auto object-contain sm:h-52 lg:h-56"
                    loading="lazy"
                  />
                </div>

                <div className="p-4 sm:p-5 lg:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand.green">{product.category}</p>
                    <div className="inline-flex items-center gap-2 rounded-full bg-brand.blue/5 px-3 py-1 text-[11px] font-semibold text-brand.blue">
                      <FiDroplet size={14} />
                      Ready Stock
                    </div>
                  </div>

                  <h2 className="mt-3 font-heading text-xl font-semibold text-slate-950 sm:text-2xl">{product.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>

                  <div className="mt-4 rounded-2xl bg-brand.blue px-4 py-3 text-white sm:px-5 sm:py-4">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-slate-200 sm:text-sm">Available Sizes</span>
                    <p className="mt-1.5 text-sm font-semibold sm:mt-2 sm:text-base">{product.capacity}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <a
                        key={size}
                        href={buildWhatsappLink(product, size)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand.green hover:text-brand.green sm:px-3.5 sm:py-2 sm:text-sm"
                      >
                        {size}
                      </a>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-slate-600">
                    {product.features.map((feature) => (
                      <p key={feature}>- {feature}</p>
                    ))}
                  </div>

                  <a
                    href={buildWhatsappLink(product, product.sizes[0])}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-button mt-5 flex w-full items-center justify-center gap-2 text-sm sm:mt-6 sm:w-fit"
                  >
                    Order on WhatsApp
                    <FiArrowRight />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell pb-20 sm:pb-24">
        <Reveal>
          <div className="overflow-hidden rounded-[36px] bg-hero-grid px-8 py-12 text-white shadow-panel sm:px-12 lg:px-16 lg:py-16">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand.green">Order Section</p>
                <h2 className="mt-5 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Water ya soft drink kitna liter chahiye? WhatsApp par direct order bhejiye.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
                  Aap bottle size, quantity, delivery location aur product name bhej sakte hain. Team jaldi se price aur availability share karegi.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['250ml', '500ml', '1L', '2L', '20L Jar', 'Bulk Order'].map((size) => (
                    <a
                      key={size}
                      href={`https://wa.me/${company.phonePrimary.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello NexGen, mujhe ${size} size ka order chahiye. Kripya rate aur MOQ share kariye.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                    >
                      {size}
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-6">
                <div className="rounded-[28px] bg-white/10 p-6">
                  <div className="flex items-center gap-3 text-brand.green">
                    <FiShoppingBag size={22} />
                    <p className="text-sm font-semibold uppercase tracking-[0.22em]">Quick Order Format</p>
                  </div>
                  <div className="mt-6 space-y-4 text-sm leading-7 text-slate-100">
                    <p>1. Product Name: Water / Jeera Masala / Mango Juice / Cola Classic / Lemon Fizz</p>
                    <p>2. Size: 250ml / 500ml / 1L / 2L / 20L</p>
                    <p>3. Quantity: Kitne carton ya bottle chahiye</p>
                    <p>4. Delivery City: Aapka location</p>
                  </div>
                  <a
                    href={`https://wa.me/${company.phonePrimary.replace(/\D/g, '')}?text=${encodeURIComponent('Hello NexGen, mujhe product order karna hai. Product name, size aur quantity discuss karni hai.')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-button mt-8 gap-2"
                  >
                    Start WhatsApp Order
                    <FiArrowRight />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
