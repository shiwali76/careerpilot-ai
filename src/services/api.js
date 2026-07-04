/**
 * services/api.js
 * -----------------------------------------------------------------------
 * Single source of truth for all backend communication.
 * Every network call the app makes lives in this file so the rest of the
 * codebase never talks to `fetch` directly.
 * -----------------------------------------------------------------------
 */

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8013').replace(/\/$/, '')

function resolveErrorMessage(errorBody, fallbackMessage) {
  const detail = errorBody?.detail

  if (typeof detail === 'string' && detail.trim()) {
    return detail
  }

  const candidate = detail?.message || detail?.error || errorBody?.message || errorBody?.error || fallbackMessage

  if (typeof candidate === 'string' && candidate.trim()) {
    return candidate
  }

  if (candidate && typeof candidate === 'object') {
    return JSON.stringify(candidate)
  }

  return fallbackMessage
}

/**
 * POST /analyze
 *
 * Sends the resume file, the target job description, and any supporting
 * documents to the backend and returns the full analysis payload.
 *
 * Expected request: multipart/form-data
 *   - resume: File
 *   - jobDescription: string
 *   - supportingFiles: File[]
 *
 * Expected response JSON shape (contract the UI renders against):
 * {
 *   careerReadinessScore: number,        // 0-100
 *   atsScore: number,                    // 0-100
 *   summary: string,
 *   skillGap: {
 *     matched: string[],
 *     missing: { skill: string, importance: 'high'|'medium'|'low' }[],
 *   },
 *   interviewQuestions: {
 *     category: string,
 *     questions: string[],
 *   }[],
 *   learningRoadmap: {
 *     stage: string,
 *     duration: string,
 *     resources: string[],
 *   }[],
 *   careerGuidance: {
 *     title: string,
 *     description: string,
 *   }[],
 *   scoreBreakdown: { label: string, value: number }[],
 * }
 */
export async function startAnalysis(
  {
    resumeFile,
    jobDescription,
    supportingFiles = [],
    recruiterType = '',
    targetCompany = '',
    githubUrl = '',
    linkedinUrl = '',
    portfolioUrl = '',
  },
  options = {}
) {
  const formData = new FormData()
  if (resumeFile) formData.append('resume', resumeFile)
  formData.append('jobDescription', jobDescription ?? '')
  formData.append('recruiter_type', recruiterType ?? '')
  formData.append('target_company', targetCompany ?? '')
  formData.append('github_url', githubUrl ?? '')
  formData.append('linkedin_url', linkedinUrl ?? '')
  formData.append('portfolio_url', portfolioUrl ?? '')
  supportingFiles.forEach((file) => formData.append('supportingFiles', file))

  let response
  try {
    response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      body: formData,
      signal: options.signal,
    })
  } catch (error) {
    throw new ApiError(
      error?.message?.includes('Failed to fetch')
        ? 'Unable to reach the analysis service. Make sure the backend is running on http://localhost:8000.'
        : (error?.message || 'Unable to reach the analysis service.'),
      0
    )
  }

  if (!response.ok) {
    let message = `Analysis failed with status ${response.status}`
    try {
      const errorBody = await response.json()
      message = resolveErrorMessage(errorBody, message)
    } catch {
      // response wasn't JSON — keep the default message
    }
    throw new ApiError(message, response.status)
  }

  return response.json()
}

export async function getAnalysisStatus(taskId, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}/analyze/status/${taskId}`, {
      method: 'GET',
      signal: options.signal,
      headers: {
        Accept: 'application/json',
      },
    })
  } catch (error) {
    throw new ApiError(
      error?.message?.includes('Failed to fetch')
        ? 'Unable to reach the analysis service while polling status. Make sure the backend is running on http://localhost:8000.'
        : (error?.message || 'Unable to reach the analysis service while polling status.'),
      0
    )
  }

  if (!response.ok) {
    let message = `Status polling failed with status ${response.status}`
    try {
      const errorBody = await response.json()
      message = resolveErrorMessage(errorBody, message)
    } catch {
      // response wasn't JSON — keep the default message
    }
    throw new ApiError(message, response.status)
  }

  return response.json()
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}
