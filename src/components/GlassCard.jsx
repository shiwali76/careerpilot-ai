import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = true, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group glass-card ${hover ? 'transition-all duration-300 hover:border-violet-400/40 hover:-translate-y-1' : ''} ${className}`}
      {...props}
    >
      {hover && <div className="scan-sweep" />}
      {children}
    </motion.div>
  )
}
