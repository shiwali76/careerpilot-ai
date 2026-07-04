import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function Timeline({ items }) {
  return (
    <div className="relative pl-2">
      <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/50 via-white/10 to-transparent" />

      <div className="space-y-8">
        {items.map((item, i) => (
          <motion.div
            key={item.stage}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative flex gap-5"
          >
            <div className="relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl bg-grad-primary shadow-glow font-display font-semibold text-white text-sm">
              {i + 1}
            </div>

            <div className="glass-card p-5 flex-1 mt-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h4 className="font-display text-base font-medium text-ink-50">{item.stage}</h4>
                <span className="font-mono text-[11px] tracking-wide uppercase text-violet-400 bg-violet-500/10 rounded-full px-2.5 py-1">
                  {item.duration}
                </span>
              </div>
              <ul className="space-y-2">
                {item.resources.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-ink-300">
                    <CheckCircle2 size={14} className="text-signal-good shrink-0 mt-0.5" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
