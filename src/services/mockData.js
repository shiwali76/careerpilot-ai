// Demo payload matching the exact shape the real POST /analyze endpoint returns.
// Used only when a person explicitly chooses "View a sample report" so the UI
// can be explored before a backend is wired up.
export const mockAnalysis = {
  careerReadinessScore: 78,
  atsScore: 64,
  summary:
    "Strong technical foundation for the Backend Developer role, with clear gaps in system design vocabulary and cloud deployment experience that are easy to close in 4-6 weeks.",
  scoreBreakdown: [
    { label: 'Technical Skills', value: 82 },
    { label: 'Experience Relevance', value: 71 },
    { label: 'Resume Formatting', value: 58 },
    { label: 'Keyword Match', value: 66 },
    { label: 'Communication', value: 85 },
  ],
  skillGap: {
    matched: ['JavaScript', 'Node.js', 'MongoDB', 'REST APIs', 'Git', 'React'],
    missing: [
      { skill: 'Docker', importance: 'high' },
      { skill: 'AWS / Cloud Deployment', importance: 'high' },
      { skill: 'System Design', importance: 'high' },
      { skill: 'GraphQL', importance: 'medium' },
      { skill: 'Redis Caching', importance: 'medium' },
      { skill: 'CI/CD Pipelines', importance: 'low' },
    ],
  },
  interviewQuestions: [
    {
      category: 'Technical',
      questions: [
        'Walk me through how you would design a URL shortening service.',
        'How does the Node.js event loop handle concurrent requests?',
        'Explain the tradeoffs between SQL and NoSQL for a booking system.',
      ],
    },
    {
      category: 'Behavioral',
      questions: [
        'Tell me about a time you had to debug a production issue under pressure.',
        'Describe a disagreement with a teammate and how you resolved it.',
      ],
    },
    {
      category: 'System Design',
      questions: [
        'How would you scale an API that suddenly gets 10x traffic overnight?',
        'Design a rate limiter for a public API.',
      ],
    },
  ],
  learningRoadmap: [
    {
      stage: 'Foundation',
      duration: 'Week 1-2',
      resources: ['Docker for Developers (course)', 'AWS Cloud Practitioner Essentials'],
    },
    {
      stage: 'Applied Practice',
      duration: 'Week 3-4',
      resources: ['Deploy 2 personal projects to AWS ECS', 'Build a rate-limited REST API with Redis'],
    },
    {
      stage: 'System Design',
      duration: 'Week 5-6',
      resources: ['Grokking the System Design Interview', 'Mock system design interviews (2x/week)'],
    },
    {
      stage: 'Interview Ready',
      duration: 'Week 7-8',
      resources: ['5 mock interviews on target role', 'Refine resume with quantified project impact'],
    },
  ],
  careerGuidance: [
    {
      title: 'Lead with quantified impact',
      description: 'Rewrite bullet points to open with measurable outcomes — latency reduced, users served, tests coverage — recruiters scan for numbers first.',
    },
    {
      title: 'Close the cloud gap fast',
      description: 'AWS or GCP fundamentals are the single highest-leverage skill missing for backend roles at your target companies right now.',
    },
    {
      title: 'Target mid-size product companies first',
      description: 'Your project depth is strong but your professional experience is light — mid-size companies weigh projects more heavily than large enterprises do.',
    },
  ],
}
