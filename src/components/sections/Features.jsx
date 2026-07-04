import { motion } from 'framer-motion'
import { Radar, ScanSearch, GitCompareArrows, MessagesSquare, Map, Compass as CompassIcon } from 'lucide-react'
import GlassCard from '../GlassCard.jsx'

const features = [
  {
    icon: Radar,
    title: 'Career Readiness Score',
    desc: 'One number that blends experience depth, skill relevance, and formatting quality into a single, honest read.',
  },
  {
    icon: ScanSearch,
    title: 'ATS Compatibility Scan',
    desc: 'The exact keyword and formatting checks applicant-tracking systems run, surfaced before a recruiter ever sees your file.',
  },
  {
    icon: GitCompareArrows,
    title: 'Skill Gap Mapping',
    desc: 'Side-by-side comparison of what the job asks for versus what your resume proves, ranked by how much it matters.',
  },
  {
    icon: MessagesSquare,
    title: 'Interview Question Bank',
    desc: 'Technical, behavioral, and system-design questions generated from the actual job description you pasted in.',
  },
  {
    icon: Map,
    title: 'Learning Roadmap',
    desc: 'A staged plan with durations and resources for closing each missing skill — not just a list of what you lack.',
  },
  {
    icon: CompassIcon,
    title: 'Career Guidance',
    desc: 'Direct, specific recommendations on positioning, target company size, and what to fix first.',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <span className="eyebrow">What you get</span>
          <h2 className="mt-4 font-display text-4xl sm:text-[2.75rem] font-semibold tracking-tight text-ink-50 leading-tight">
            Six ways to see your resume the way the system does
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <GlassCard key={f.title} delay={i * 0.08} className="p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] mb-5 group-hover:bg-grad-primary transition-colors duration-300">
                <f.icon size={19} className="text-violet-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-medium text-ink-50 mb-2">{f.title}</h3>
              <p className="text-sm text-ink-400 leading-relaxed">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
