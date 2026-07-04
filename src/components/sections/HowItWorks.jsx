import { motion } from 'framer-motion'
import { UploadCloud, ClipboardList, Cpu, TrendingUp } from 'lucide-react'

const steps = [
  {
    icon: UploadCloud,
    title: 'Upload your resume',
    desc: 'Drop in your current resume as a PDF or Word doc — no reformatting needed.',
  },
  {
    icon: ClipboardList,
    title: 'Paste the job description',
    desc: 'Add the listing you\'re targeting, plus any supporting documents like a portfolio or cover letter.',
  },
  {
    icon: Cpu,
    title: 'AI reads both, side by side',
    desc: 'The model cross-references your experience against the role\'s real requirements — the same way an ATS and a recruiter would.',
  },
  {
    icon: TrendingUp,
    title: 'Get your full report',
    desc: 'Scores, skill gaps, tailored interview questions, and a roadmap land in under a minute.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="eyebrow">The process</span>
          <h2 className="mt-4 font-display text-4xl sm:text-[2.75rem] font-semibold tracking-tight text-ink-50 leading-tight">
            From upload to insight in four steps
          </h2>
        </div>

        <div className="relative grid md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-primary shadow-glow mb-6">
                <step.icon size={22} className="text-white" />
              </div>
              <span className="font-mono text-xs text-violet-400 tracking-wide">STEP {i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-medium text-ink-50">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
