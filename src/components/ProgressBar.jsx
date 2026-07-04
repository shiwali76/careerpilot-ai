import { motion } from 'framer-motion'

export default function ProgressBar({ label, value, delay = 0 }) {
  const tone = value >= 75 ? '#3DDC97' : value >= 50 ? '#F5B942' : '#F26B6B'

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-ink-200 font-body">{label}</span>
        <span className="text-sm font-mono text-ink-50 tabular-nums">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: tone, boxShadow: `0 0 10px ${tone}80` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
