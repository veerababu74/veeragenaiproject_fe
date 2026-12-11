// veeraportfoliobe — personal portfolio backend (https://veeraportfoliobe.vercel.app).
// Routed via /portfolio-api in both Vercel (vercel.json) and local dev (vite.config.js)
// so no .env configuration is required and requests stay same-origin (no CORS issues).
const PORTFOLIO_API_URL = '/portfolio-api'

async function portfolioFetch(path, options = {}) {
  let response
  try {
    response = await fetch(`${PORTFOLIO_API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
      signal: options.signal ?? AbortSignal.timeout(20000),
    })
  } catch (networkErr) {
    if (networkErr.name === 'TimeoutError') {
      throw new Error('Portfolio service took too long to respond.')
    }
    throw new Error('Cannot reach the portfolio service right now.')
  }

  let data = null
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      data = await response.json()
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    throw new Error(data?.detail || `Portfolio service error ${response.status}`)
  }

  return data
}

export const portfolioApi = {
  getProfile: () => portfolioFetch('/api/profile/'),
  getAbout: () => portfolioFetch('/api/profile/about'),
  getSettings: () => portfolioFetch('/api/profile/settings'),
  getSkills: () => portfolioFetch('/api/content/skills'),
  getExperience: () => portfolioFetch('/api/content/experience'),
  getEducation: () => portfolioFetch('/api/content/education'),
  getCertifications: () => portfolioFetch('/api/content/certifications'),
  sendContact: (payload) =>
    portfolioFetch('/api/contact/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  chat: (message) =>
    portfolioFetch('/api/chatbot/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),
}
