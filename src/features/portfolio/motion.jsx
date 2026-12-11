import { useEffect, useMemo, useState } from 'react'
import { prefersReducedMotion, useCountUp, useInViewOnce } from './useMotion'

/* Types out each "|"-separated phrase, holds it, deletes it, and moves on. */
export function Typewriter({ source, className }) {
  const words = useMemo(
    () => (source || '').split('|').map((w) => w.trim()).filter(Boolean),
    [source],
  )
  const [state, setState] = useState({ word: 0, chars: 0, deleting: false })
  const reduced = prefersReducedMotion()
  const current = words.length ? words[state.word % words.length] : ''

  useEffect(() => {
    if (!words.length || reduced) return undefined
    const cur = words[state.word % words.length]
    let delay = state.deleting ? 36 : 75
    if (!state.deleting && state.chars === cur.length) delay = 1800
    if (state.deleting && state.chars === 0) delay = 350

    const timer = setTimeout(() => {
      setState((prev) => {
        const word = words[prev.word % words.length]
        if (!prev.deleting) {
          return prev.chars < word.length
            ? { ...prev, chars: prev.chars + 1 }
            : { ...prev, deleting: true }
        }
        if (prev.chars > 0) return { ...prev, chars: prev.chars - 1 }
        return { word: (prev.word + 1) % words.length, chars: 0, deleting: false }
      })
    }, delay)
    return () => clearTimeout(timer)
  }, [state, words, reduced])

  const shown = reduced ? current : current.slice(0, state.chars)
  return (
    <span className={className}>
      {shown}
      <i className="about-caret" aria-hidden="true" />
    </span>
  )
}

export function StatCard({ icon: Icon, value, suffix = '', label, delay = 0 }) {
  const [ref, inView] = useInViewOnce()
  const count = useCountUp(typeof value === 'number' ? value : null, inView)
  const display = typeof value === 'number' ? `${count}${suffix}` : value

  return (
    <div ref={ref} className="about-stat" style={{ '--d': `${delay}ms` }}>
      <span className="about-stat-icon"><Icon size={18} /></span>
      <strong>{display}</strong>
      <span>{label}</span>
    </div>
  )
}
