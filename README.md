# CareerPilot AI

A dark-mode, glassmorphic career-readiness platform: paste a job description,
upload a resume, and get an ATS score, skill-gap breakdown, interview
questions, and a learning roadmap back from your backend's `POST /analyze`
endpoint.

## Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- Framer Motion
- Recharts (score-breakdown radar chart)
- lucide-react (icons)
- React Router

## Getting started

```bash
npm install
cp .env.example .env      # point VITE_API_BASE_URL at your backend
npm run dev
```

Open http://localhost:5173.

## Project structure

```
src/
  components/         Reusable UI: GlassCard, SignalRing, ProgressBar, Timeline,
                       UploadZone, Navbar, Footer, GradientBackdrop
  components/sections/ Landing-page sections: Hero, Features, HowItWorks,
                       Testimonials, ClosingCta
  pages/
    Landing.jsx        Marketing page
    Dashboard.jsx       Upload resume / paste JD / upload supporting docs
    Results.jsx         Full analysis report
  services/
    api.js              ALL network calls live here — analyzeResume()
    mockData.js          Sample payload used by "View a sample report"
  utils/
    generateReport.js    Client-side "Download report" (.txt) generator
```

## Backend contract

The frontend sends one request:

```
POST {VITE_API_BASE_URL}/analyze
Content-Type: multipart/form-data

resume:            File   (required)
jobDescription:    string (required)
supportingFiles:   File[] (optional, repeated field)
```

And expects this JSON shape back:

```jsonc
{
  "careerReadinessScore": 78,        // 0-100
  "atsScore": 64,                    // 0-100
  "summary": "string",
  "scoreBreakdown": [
    { "label": "Technical Skills", "value": 82 }
  ],
  "skillGap": {
    "matched": ["React", "Node.js"],
    "missing": [
      { "skill": "Docker", "importance": "high" }
    ]
  },
  "interviewQuestions": [
    { "category": "Technical", "questions": ["..."] }
  ],
  "learningRoadmap": [
    { "stage": "Foundation", "duration": "Week 1-2", "resources": ["..."] }
  ],
  "careerGuidance": [
    { "title": "string", "description": "string" }
  ]
}
```

This exact shape is documented as a comment above `analyzeResume()` in
`src/services/api.js`, and mirrored in `src/services/mockData.js` so the UI
can be developed and demoed independent of the backend.

If a backend isn't running yet, use the "View a sample report" link on the
Dashboard (or the same link that appears if a request fails) to preview the
Results page with mock data.

## Notes

- All color, type, and motion tokens are defined once in `tailwind.config.js`
  and `src/index.css` — no inline magic-number styling.
- Respects `prefers-reduced-motion`.
- `npm run build` produces a static `dist/` bundle deployable anywhere
  (Vercel, Netlify, static hosting, or behind your backend).
