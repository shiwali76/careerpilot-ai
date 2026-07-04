import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, FileText, CheckCircle2, XCircle } from 'lucide-react'
import GradientBackdrop from '../GradientBackdrop.jsx'

const tags = [
  { label: 'React', match: true },
  { label: 'Node.js', match: true },
  { label: 'Docker', match: false },
  { label: 'System Design', match: false },
  { label: 'MongoDB', match: true },
]

export default function Hero() {
  return (
    <section className="relative pt-40 pb-28 px-6 overflow-hidden">
      <GradientBackdrop variant="hero" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: thesis */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-7"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal-good animate-pulseglow" />
            <span className="font-mono text-xs tracking-wide text-ink-200">Reads your resume the way an ATS does</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-semibold leading-[1.05] tracking-tight text-ink-50"
          >
            Know exactly where
            <br />
            you stand — <span className="grad-text">before</span>
            <br />
            they do.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-ink-200 max-w-lg leading-relaxed"
          >
            Paste a job description, upload your resume, and get the same
            read an applicant-tracking system and a hiring manager would
            give you — plus the roadmap to close every gap.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/dashboard" className="btn-primary">
              Analyze my resume <ArrowRight size={16} />
            </Link>
            <a href="#how-it-works" className="btn-secondary">
              See how it works
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex items-center gap-8 font-mono text-xs text-ink-400"
          >
            <span><span className="text-ink-50 font-semibold">12,400+</span> resumes scored</span>
            <span className="h-3 w-px bg-white/10" />
            <span><span className="text-ink-50 font-semibold">64%</span> avg. ATS lift</span>
          </motion.div>
        </div>

        {/* Right: signature live-scan visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative glass-card p-6 max-w-md mx-auto overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-32 animate-scanline bg-gradient-to-b from-transparent via-violet-400/25 to-transparent" />

            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06]">
                  <FileText size={15} className="text-violet-400" />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink-50">resume_shiwali.pdf</p>
                  <p className="text-[11px] text-ink-400 font-mono">scanning against job description…</p>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-signal-good animate-pulseglow" />
            </div>

            <div className="space-y-2.5 mb-6">
              {[92, 68, 84, 45].map((w, i) => (
                <div key={i} className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    className="h-full bg-grad-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${w}%` }}
                    transition={{ duration: 1.2, delay: 0.8 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag, i) => (
                <motion.span
                  key={tag.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3 + i * 0.12 }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border ${
                    tag.match
                      ? 'border-signal-good/30 text-signal-good bg-signal-good/10'
                      : 'border-signal-low/30 text-signal-low bg-signal-low/10'
                  }`}
                >
                  {tag.match ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                  {tag.label}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
              className="flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 border border-white/[0.06]"
            >
              <span className="text-xs font-mono text-ink-400 uppercase tracking-wide">Career Readiness</span>
              <span className="font-display text-xl font-semibold grad-text">78/100</span>
            </motion.div>
          </div>

          <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-2xl bg-grad-primary opacity-20 blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  )
}
