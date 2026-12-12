import { useEffect, useState } from 'react'
import './AiLoader.css'

const DEFAULT_MESSAGES = [
  'Warming up models…',
  'Connecting neural pathways…',
  'Loading your workspace…',
  'Assembling context…',
  'Almost ready…',
]

/**
 * Shared AI-inspired loading UI for Veera GenAI.
 * @param {'fullscreen' | 'panel' | 'inline'} [variant='fullscreen']
 * @param {string} [title='Veera AI']
 * @param {string} [message] Fixed status line. When omitted, rotates through messages.
 * @param {string[]} [messages] Custom rotating status lines for fullscreen/panel.
 */
export default function AiLoader({
  variant = 'fullscreen',
  title = 'Veera AI',
  message,
  messages = DEFAULT_MESSAGES,
}) {
  const [index, setIndex] = useState(0)
  const rotating = !message && messages.length > 0
  const status = message || messages[index % messages.length]

  useEffect(() => {
    if (!rotating) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % messages.length)
    }, 1800)
    return () => window.clearInterval(timer)
  }, [rotating, messages])

  return (
    <div className={`ai-loader ai-loader-${variant}`} role="status" aria-live="polite" aria-busy="true">
      <div className="ai-loader-stage" aria-hidden="true">
        <div className="ai-loader-grid" />
        <div className="ai-loader-glow" />
        <div className="ai-loader-orbit ai-loader-orbit-a">
          <i />
        </div>
        <div className="ai-loader-orbit ai-loader-orbit-b">
          <i />
          <i />
        </div>
        <div className="ai-loader-ring" />
        <div className="ai-loader-core">
          <span />
          <span />
          <span />
        </div>
        <div className="ai-loader-scan" />
      </div>

      <div className="ai-loader-copy">
        <strong className="ai-loader-title">{title}</strong>
        <p className="ai-loader-status" key={status}>{status}</p>
        <div className="ai-loader-bars" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
      </div>
    </div>
  )
}
