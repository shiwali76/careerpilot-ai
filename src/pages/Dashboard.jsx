import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, AlertTriangle, CheckCircle2, Circle, Loader2 } from 'lucide-react'
import UploadZone from '../components/UploadZone.jsx'
import GradientBackdrop from '../components/GradientBackdrop.jsx'
import { startAnalysis, getAnalysisStatus } from '../services/api.js'
import { mockAnalysis } from '../services/mockData.js'

export default function Dashboard() {
  const navigate = useNavigate()
  const [resumeFile, setResumeFile] = useState([])
  const [supportingFiles, setSupportingFiles] = useState([])
  const [jobDescription, setJobDescription] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | error
  const [errorMsg, setErrorMsg] = useState('')
  const [currentTask, setCurrentTask] = useState('')
  const [taskProgress, setTaskProgress] = useState({ completed: null, total: null })
  const pollingTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (pollingTimerRef.current) {
        clearTimeout(pollingTimerRef.current)
      }
    }
  }, [])

  const checks = useMemo(
    () => [
      { label: 'Resume uploaded', done: resumeFile.length > 0 },
      { label: 'Job description added', done: jobDescription.trim().length > 20 },
      { label: 'Supporting docs (optional)', done: supportingFiles.length > 0, optional: true },
    ],
    [resumeFile, jobDescription, supportingFiles]
  )

  const readyToAnalyze = resumeFile.length > 0 && jobDescription.trim().length > 20
  const progress = Math.round(
    (checks.filter((c) => c.done || c.optional).length / checks.length) * 100
  )

  const pollStatus = async (taskId) => {
    try {
      while (true) {
        const statusData = await getAnalysisStatus(taskId)
        const normalizedStatus = (() => {
          const raw = String(statusData?.status ?? '').trim().toLowerCase()
          if (!raw) return 'unknown'
          if (['completed', 'complete', 'finished', 'success', 'succeeded'].includes(raw)) return 'completed'
          if (['running', 'in_progress', 'in progress', 'pending', 'queued', 'working'].includes(raw)) return 'running'
          if (['error', 'failed', 'failure', 'cancelled', 'canceled'].includes(raw)) return 'error'
          return raw
        })()

        console.log('[pollStatus] status=', normalizedStatus, statusData)

        if (normalizedStatus === 'running') {
          setCurrentTask(statusData.current_task || 'Processing')
          setTaskProgress({
            completed: statusData.progress?.completed_tasks ?? null,
            total: statusData.progress?.total_tasks ?? null,
          })
        }

        if (normalizedStatus === 'completed') {
          navigate('/results', {
            state: {
              analysis: statusData.result ?? statusData.crewStatus?.result ?? statusData.crewStatus?.result_json ?? statusData.crewStatus?.output ?? null,
            },
          })
          return
        }

        if (normalizedStatus === 'error') {
          throw new Error(statusData.error || 'CrewAI execution failed.')
        }

        await new Promise((resolve) => {
          pollingTimerRef.current = setTimeout(resolve, 2000)
        })
      }
    } catch (err) {
      if (pollingTimerRef.current) {
        clearTimeout(pollingTimerRef.current)
      }
      setStatus('error')
      setErrorMsg(err?.message || 'Something went wrong while polling status.')
    }
  }

  const handleAnalyze = async () => {
    if (!readyToAnalyze) return
    setStatus('loading')
    setErrorMsg('')
    setCurrentTask('Starting analysis')
    setTaskProgress({ completed: null, total: null })

    try {
      const result = await startAnalysis({
        resumeFile: resumeFile[0],
        jobDescription,
        supportingFiles,
      })
      if (!result?.taskId) {
        throw new Error('CrewAI kickoff did not return a task ID.')
      }
      await pollStatus(result.taskId)
    } catch (err) {
      setStatus('error')
      const message = err?.message || 'Something went wrong reaching the analysis service.'
      setErrorMsg(
        message.includes('Monthly execution limit exceeded')
          ? 'The CrewAI deployment has hit its monthly execution limit. Please try again later or contact the service owner.'
          : message
      )
    }
  }

  const viewSample = () => {
    navigate('/results', { state: { analysis: mockAnalysis, isSample: true } })
  }

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6">
      <GradientBackdrop variant="page" />

      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <span className="eyebrow">New analysis</span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-50">
            Let's see how you stack up
          </h1>
          <p className="mt-3 text-ink-400 max-w-xl">
            Upload your resume and the job description you're targeting. Supporting documents are optional but help sharpen the read.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          {/* Main form */}
          <div className="glass-card p-7 sm:p-8 space-y-8">
            <UploadZone
              label="Resume"
              hint="PDF or Word doc, one file."
              accept=".pdf,.doc,.docx"
              files={resumeFile}
              onChange={setResumeFile}
            />

            <div>
              <label className="block text-sm font-medium text-ink-50 mb-1">Job description</label>
              <p className="text-xs text-ink-400 mb-3">Paste the full listing — the more detail, the sharper the skill-gap analysis.</p>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={9}
                placeholder="Paste the job description here…"
                className="w-full rounded-xl bg-white/[0.03] border border-white/[0.1] px-4 py-3.5 text-sm text-ink-100 placeholder:text-ink-400/70 focus:outline-none focus:border-violet-400/60 focus:bg-white/[0.05] transition-colors resize-none font-body"
              />
              <div className="flex justify-end mt-1.5">
                <span className="text-[11px] font-mono text-ink-400">{jobDescription.length} characters</span>
              </div>
            </div>

            <UploadZone
              label="Supporting documents"
              hint="Cover letters, portfolios, certificates — optional."
              multiple
              accept=".pdf"
              files={supportingFiles}
              onChange={setSupportingFiles}
            />

            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-start gap-3 rounded-xl border border-signal-low/30 bg-signal-low/[0.08] px-4 py-3.5"
                >
                  <AlertTriangle size={16} className="text-signal-low shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-ink-100">{errorMsg}</p>
                    <button onClick={viewSample} className="text-violet-400 hover:text-violet-300 font-medium mt-1.5 underline underline-offset-2">
                      View a sample report instead
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleAnalyze}
              disabled={!readyToAnalyze || status === 'loading'}
              className="btn-primary w-full !py-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={17} className="animate-spin" /> Analyzing your resume…
                </>
              ) : (
                <>
                  <Sparkles size={17} /> Analyze my resume
                </>
              )}
            </button>

            {status === 'loading' && (
              <div className="mt-4 rounded-2xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-ink-300">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-ink-100">Agent progress</span>
                  <span>{taskProgress.completed != null && taskProgress.total != null ? `${taskProgress.completed}/${taskProgress.total}` : '…'}</span>
                </div>
                <p className="mt-2 text-sm text-ink-300">
                  {currentTask || 'Waiting for CrewAI to begin.'}
                </p>
                {taskProgress.completed != null && taskProgress.total != null && (
                  <div className="mt-3 h-2 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-400 to-cyan-400"
                      style={{ width: `${Math.round((taskProgress.completed / taskProgress.total) * 100)}%` }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Side panel */}
          <div className="space-y-5">
            <div className="glass-card p-6">
              <h3 className="font-display text-sm font-medium text-ink-50 mb-5">Submission checklist</h3>
              <div className="space-y-4 mb-6">
                {checks.map((c) => (
                  <div key={c.label} className="flex items-center gap-2.5">
                    {c.done ? (
                      <CheckCircle2 size={16} className="text-signal-good shrink-0" />
                    ) : (
                      <Circle size={16} className="text-ink-400 shrink-0" />
                    )}
                    <span className={`text-sm ${c.done ? 'text-ink-100' : 'text-ink-400'}`}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  className="h-full bg-grad-primary rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <p className="text-[11px] font-mono text-ink-400 mt-2">{progress}% ready</p>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-display text-sm font-medium text-ink-50 mb-3">What happens next</h3>
              <p className="text-sm text-ink-400 leading-relaxed">
                Your files are parsed, matched against the job description, and scored across five dimensions. You'll land on a full report with charts, a skill-gap breakdown, and a learning roadmap.
              </p>
            </div>

            <button
              onClick={viewSample}
              className="w-full text-center text-sm text-ink-400 hover:text-violet-400 transition-colors font-mono underline underline-offset-4 decoration-white/20"
            >
              Just want to preview a sample report?
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
