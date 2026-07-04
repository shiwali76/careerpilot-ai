import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Tooltip,
} from 'recharts'
import {
  Download, ArrowLeft, CheckCircle2, AlertCircle, MessageCircleQuestion,
  Compass, Info,
} from 'lucide-react'
import SignalRing from '../components/SignalRing.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import GlassCard from '../components/GlassCard.jsx'
import Timeline from '../components/Timeline.jsx'
import GradientBackdrop from '../components/GradientBackdrop.jsx'
import { mockAnalysis } from '../services/mockData.js'
import { downloadReport } from '../utils/generateReport.js'

const importanceColor = {
  high: { text: 'text-signal-low', bg: 'bg-signal-low/10', border: 'border-signal-low/30' },
  medium: { text: 'text-signal-mid', bg: 'bg-signal-mid/10', border: 'border-signal-mid/30' },
  low: { text: 'text-ink-400', bg: 'bg-white/[0.05]', border: 'border-white/10' },
}

export default function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const analysis = location.state?.analysis || mockAnalysis
  const isSample = location.state?.isSample

  const chartData = (analysis.scoreBreakdown || []).map((d) => ({ subject: d.label, value: d.value }))

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6">
      <GradientBackdrop variant="page" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-10">
          <div>
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-violet-400 transition-colors mb-4"
            >
              <ArrowLeft size={14} /> Back to dashboard
            </button>
            <span className="eyebrow">Analysis complete</span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-50">
              Your career readiness report
            </h1>
            {isSample && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-violet-400 bg-violet-500/10 rounded-full px-3 py-1">
                <Info size={12} /> Sample report — connect a backend to see your real results
              </p>
            )}
          </div>

          <button onClick={() => downloadReport(analysis)} className="btn-primary shrink-0">
            <Download size={16} /> Download report
          </button>
        </div>

        {/* Score hero */}
        <GlassCard className="p-8 sm:p-10 mb-6" hover={false}>
          <div className="grid md:grid-cols-[auto_auto_1fr] gap-10 items-center justify-items-center md:justify-items-start">
            <SignalRing value={analysis.careerReadinessScore} label="Career Readiness" />
            <SignalRing value={analysis.atsScore} label="ATS Score" />
            <div>
              <h3 className="font-display text-lg font-medium text-ink-50 mb-2">What this means</h3>
              <p className="text-sm text-ink-300 leading-relaxed max-w-md">{analysis.summary}</p>
            </div>
          </div>
        </GlassCard>

        {/* Score breakdown: chart + progress bars */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <GlassCard className="p-7" hover={false}>
            <h3 className="font-display text-lg font-medium text-ink-50 mb-1">Score breakdown</h3>
            <p className="text-sm text-ink-400 mb-4">How your resume performs across each dimension.</p>
            <div className="h-72 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={chartData} outerRadius="72%">
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#9694B3', fontSize: 11, fontFamily: 'Inter' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="#8B5CF6"
                    fill="#8B5CF6"
                    fillOpacity={0.35}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#0D0C1A',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 10,
                      fontSize: 12,
                      fontFamily: 'Inter',
                    }}
                    labelStyle={{ color: '#F6F4FF' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="p-7" hover={false}>
            <h3 className="font-display text-lg font-medium text-ink-50 mb-1">Detailed scores</h3>
            <p className="text-sm text-ink-400 mb-6">Exact percentages behind the chart.</p>
            <div className="space-y-5">
              {(analysis.scoreBreakdown || []).map((s, i) => (
                <ProgressBar key={s.label} label={s.label} value={s.value} delay={i * 0.08} />
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Skill gap */}
        <GlassCard className="p-7 sm:p-8 mb-6" hover={false}>
          <h3 className="font-display text-lg font-medium text-ink-50 mb-1">Skill gap</h3>
          <p className="text-sm text-ink-400 mb-6">What you already prove versus what the role still expects.</p>
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h4 className="flex items-center gap-2 text-sm font-medium text-signal-good mb-4">
                <CheckCircle2 size={15} /> Matched skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.skillGap?.matched?.map((skill) => (
                  <span key={skill} className="rounded-full border border-signal-good/30 bg-signal-good/10 px-3 py-1.5 text-sm text-signal-good">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-sm font-medium text-signal-low mb-4">
                <AlertCircle size={15} /> Missing skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {analysis.skillGap?.missing?.map((m) => {
                  const c = importanceColor[m.importance] || importanceColor.low
                  return (
                    <span key={m.skill} className={`inline-flex items-center gap-1.5 rounded-full border ${c.border} ${c.bg} px-3 py-1.5 text-sm ${c.text}`}>
                      {m.skill}
                      <span className="text-[10px] font-mono uppercase opacity-70">{m.importance}</span>
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Interview questions */}
        <GlassCard className="p-7 sm:p-8 mb-6" hover={false}>
          <h3 className="flex items-center gap-2 font-display text-lg font-medium text-ink-50 mb-1">
            <MessageCircleQuestion size={18} className="text-violet-400" /> Interview questions
          </h3>
          <p className="text-sm text-ink-400 mb-6">Tailored to the job description you provided.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {analysis.interviewQuestions?.map((cat) => (
              <div key={cat.category} className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-5">
                <span className="font-mono text-[11px] uppercase tracking-wide text-violet-400">{cat.category}</span>
                <ul className="mt-3 space-y-3">
                  {cat.questions.map((q, i) => (
                    <li key={i} className="text-sm text-ink-200 leading-snug pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-ink-400">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Learning roadmap */}
        <div className="mb-6">
          <div className="mb-6 px-1">
            <h3 className="font-display text-lg font-medium text-ink-50 mb-1">Learning roadmap</h3>
            <p className="text-sm text-ink-400">A staged plan to close your skill gaps.</p>
          </div>
          <Timeline items={analysis.learningRoadmap || []} />
        </div>

        {/* Career guidance */}
        <GlassCard className="p-7 sm:p-8" hover={false}>
          <h3 className="flex items-center gap-2 font-display text-lg font-medium text-ink-50 mb-1">
            <Compass size={18} className="text-violet-400" /> Career guidance
          </h3>
          <p className="text-sm text-ink-400 mb-6">Specific moves to make next.</p>
          <div className="space-y-4">
            {analysis.careerGuidance?.map((g, i) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 rounded-xl bg-white/[0.03] border border-white/[0.07] p-5"
              >
                <span className="font-display text-xl font-semibold grad-text shrink-0 w-8">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h4 className="text-sm font-medium text-ink-50 mb-1">{g.title}</h4>
                  <p className="text-sm text-ink-400 leading-relaxed">{g.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <div className="mt-10 text-center">
          <Link to="/dashboard" className="text-sm text-ink-400 hover:text-violet-400 transition-colors font-mono underline underline-offset-4 decoration-white/20">
            Run another analysis
          </Link>
        </div>
      </div>
    </div>
  )
}
