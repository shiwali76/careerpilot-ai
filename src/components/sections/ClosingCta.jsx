import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ClosingCta() {
  return (
    <section className="relative px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass-card p-12 sm:p-16 text-center overflow-hidden"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-grad-primary opacity-30 blur-[100px] -z-10" />
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-50 max-w-lg mx-auto leading-tight">
            Stop guessing why applications go quiet.
          </h2>
          <p className="mt-4 text-ink-300 max-w-md mx-auto">
            Run your resume against a real job description and get the full report in under a minute.
          </p>
          <Link to="/dashboard" className="btn-primary mt-8">
            Analyze my resume <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
