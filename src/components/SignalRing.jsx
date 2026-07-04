import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * SignalRing — the product's signature visual.
 * A radar-style ring that sweeps once on mount, settles into a score arc,
 * and reports a verdict color (good / mid / low) the way a diagnostic
 * instrument would — not a generic donut chart.
 */
export default function SignalRing({ value = 0, label, size = 200, strokeWidth = 10 }) {
  const [display, setDisplay] = useState(0)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    const timeout = setTimeout(() => setDisplay(value), 300)
    return () => clearTimeout(timeout)
  }, [value])

  const tone =
    value >= 75 ? 'good' : value >= 50 ? 'mid' : 'low'

  const toneColor = {
    good: '#3DDC97',
    mid: '#F5B942',
    low: '#F26B6B',
  }[tone]

  const toneLabel = {
    good: 'Strong',
    mid: 'Developing',
    low: 'Needs work',
  }[tone]

  const offset = circumference - (display / 100) * circumference

  return (
    <div className="relative flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={toneColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ filter: `drop-shadow(0 0 8px ${toneColor}80)` }}
        />
      </svg>

      {/* orbiting marker */}
      <div
        className="absolute inset-0 animate-orbit"
        style={{ animationDuration: '10s' }}
      >
        <div
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            top: strokeWidth / 2 - 3,
            left: '50%',
            backgroundColor: toneColor,
            boxShadow: `0 0 8px 2px ${toneColor}`,
          }}
        />
      </div>

      <div className="absolute flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-display text-4xl font-semibold text-ink-50 tabular-nums"
        >
          {Math.round(display)}
        </motion.span>
        <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-400 mt-1">
          {label}
        </span>
        <span
          className="font-mono text-[10px] tracking-[0.1em] uppercase mt-1.5 px-2 py-0.5 rounded-full"
          style={{ color: toneColor, backgroundColor: `${toneColor}1A` }}
        >
          {toneLabel}
        </span>
      </div>
    </div>
  )
}
