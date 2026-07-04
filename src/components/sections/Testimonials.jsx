import { Star } from 'lucide-react'
import GlassCard from '../GlassCard.jsx'

const testimonials = [
  {
    quote: 'My ATS score was 41. I fixed exactly what it flagged, reran it, hit 88, and had two interviews booked within a week.',
    name: 'Ananya R.',
    role: 'SDE-1 @ mid-size fintech',
  },
  {
    quote: 'The skill gap list was the first time anyone told me specifically what was missing instead of just "add more projects."',
    name: 'Rohit K.',
    role: 'Backend Developer, new grad',
  },
  {
    quote: 'The learning roadmap gave me an actual eight-week plan instead of a vague list. I followed it and it worked.',
    name: 'Meera S.',
    role: 'Full Stack Developer',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <span className="eyebrow">Proof, not promises</span>
          <h2 className="mt-4 font-display text-4xl sm:text-[2.75rem] font-semibold tracking-tight text-ink-50 leading-tight">
            People who fixed what actually mattered
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <GlassCard key={t.name} delay={i * 0.1} className="p-7 flex flex-col">
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} className="fill-violet-400 text-violet-400" />
                ))}
              </div>
              <p className="text-[15px] text-ink-200 leading-relaxed flex-1">"{t.quote}"</p>
              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <p className="text-sm font-medium text-ink-50">{t.name}</p>
                <p className="text-xs text-ink-400 font-mono mt-0.5">{t.role}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
