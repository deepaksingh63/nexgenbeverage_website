import { useState } from 'react'
import emailjs from '@emailjs/browser'

const initialForm = {
  name: '',
  company: '',
  phone: '',
  email: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'EmailJS keys are not configured yet. Add your VITE_EMAILJS_* values to enable submissions.',
      })
      setIsSubmitting(false)
      return
    }

    try {
      await emailjs.send(serviceId, templateId, form, { publicKey })
      setStatus({ type: 'success', message: 'Thanks, your inquiry has been sent. Our team will connect with you shortly.' })
      setForm(initialForm)
    } catch (error) {
      setStatus({ type: 'error', message: 'Something went wrong while sending your message. Please try again or call us directly.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-7 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Name
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand.blue"
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Company
          <input
            required
            name="company"
            value={form.company}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand.blue"
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Phone
          <input
            required
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand.blue"
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Email
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand.blue"
          />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-slate-700">
        Message
        <textarea
          required
          name="message"
          rows="6"
          value={form.message}
          onChange={handleChange}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand.blue"
        />
      </label>
      {status.message && (
        <p className={`mt-4 text-sm ${status.type === 'success' ? 'text-brand.green' : 'text-red-600'}`}>{status.message}</p>
      )}
      <button type="submit" disabled={isSubmitting} className="cta-button mt-6 disabled:cursor-not-allowed disabled:opacity-70">
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  )
}
