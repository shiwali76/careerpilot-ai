import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isLanding = location.pathname === '/'

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`glass rounded-2xl px-5 py-3 flex items-center justify-between transition-shadow duration-300 ${
            scrolled ? 'shadow-card' : ''
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-grad-primary shadow-glow">
              <Compass size={16} className="text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display font-semibold text-[15px] tracking-tight text-ink-50">
              CareerPilot <span className="grad-text">AI</span>
            </span>
          </Link>

          {isLanding && (
            <nav className="hidden md:flex items-center gap-8 font-body text-sm text-ink-200">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            </nav>
          )}

          <Link to="/dashboard" className="btn-primary !px-5 !py-2.5 text-sm">
            Get my score
          </Link>
        </div>
      </div>
    </motion.header>
  )
}
