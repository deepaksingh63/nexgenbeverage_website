import { useEffect, useState } from 'react'
import { FiArrowUp, FiMessageCircle, FiPhoneCall } from 'react-icons/fi'
import { company } from '../data/siteData'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${company.phonePrimary.replace(/\D/g, '')}`}
        target="_blank"
        rel="noreferrer"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition hover:-translate-y-1"
        aria-label="Chat on WhatsApp"
      >
        <FiMessageCircle size={24} className="text-white" />
      </a>
      <a
        href={`tel:${company.phonePrimary}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#0B2E69] text-white shadow-lg shadow-[#0B2E69]/30 transition hover:-translate-y-1"
        aria-label="Call now"
      >
        <FiPhoneCall size={22} className="text-white" />
      </a>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="grid h-14 w-14 place-items-center rounded-full bg-slate-950 text-white shadow-lg shadow-slate-900/30 transition hover:-translate-y-1"
          aria-label="Back to top"
        >
          <FiArrowUp size={20} className="text-white" />
        </button>
      )}
    </div>
  )
}
