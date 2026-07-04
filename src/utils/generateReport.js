export function downloadReport(analysis) {
  const lines = []
  lines.push('CAREERPILOT AI — CAREER ANALYSIS REPORT')
  lines.push('='.repeat(48))
  lines.push('')
  lines.push(`Career Readiness Score: ${analysis.careerReadinessScore}/100`)
  lines.push(`ATS Score: ${analysis.atsScore}/100`)
  lines.push('')
  lines.push('SUMMARY')
  lines.push('-'.repeat(48))
  lines.push(analysis.summary || 'No summary provided.')
  lines.push('')

  if (analysis.scoreBreakdown?.length) {
    lines.push('SCORE BREAKDOWN')
    lines.push('-'.repeat(48))
    analysis.scoreBreakdown.forEach((s) => lines.push(`- ${s.label}: ${s.value}%`))
    lines.push('')
  }

  if (analysis.skillGap) {
    lines.push('SKILL GAP')
    lines.push('-'.repeat(48))
    lines.push(`Matched skills: ${analysis.skillGap.matched?.join(', ') || 'None listed'}`)
    lines.push('Missing skills:')
    analysis.skillGap.missing?.forEach((m) => lines.push(`  - ${m.skill} (${m.importance} priority)`))
    lines.push('')
  }

  if (analysis.interviewQuestions?.length) {
    lines.push('INTERVIEW QUESTIONS')
    lines.push('-'.repeat(48))
    analysis.interviewQuestions.forEach((cat) => {
      lines.push(`${cat.category}:`)
      cat.questions.forEach((q) => lines.push(`  - ${q}`))
    })
    lines.push('')
  }

  if (analysis.learningRoadmap?.length) {
    lines.push('LEARNING ROADMAP')
    lines.push('-'.repeat(48))
    analysis.learningRoadmap.forEach((stage, i) => {
      lines.push(`${i + 1}. ${stage.stage} (${stage.duration})`)
      stage.resources.forEach((r) => lines.push(`   - ${r}`))
    })
    lines.push('')
  }

  if (analysis.careerGuidance?.length) {
    lines.push('CAREER GUIDANCE')
    lines.push('-'.repeat(48))
    analysis.careerGuidance.forEach((g) => {
      lines.push(`- ${g.title}: ${g.description}`)
    })
    lines.push('')
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'careerpilot-ai-report.txt'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
