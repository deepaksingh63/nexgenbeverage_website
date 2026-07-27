import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from './Footer'
import FloatingActions from './FloatingActions'
import Navbar from './Navbar'

export default function Layout({ children }) {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
