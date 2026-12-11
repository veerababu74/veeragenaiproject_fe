import { useEffect, useRef, useState } from 'react'

const hasIntersectionObserver = () => typeof window !== 'undefined' && 'IntersectionObserver' in window

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

/* Marks every [data-reveal] block inside the About page as visible once it
 * scrolls into view. CSS does the actual animation via [data-visible="true"]. */
export function useRevealOnScroll(ready) {
  useEffect(() => {
    if (!ready) return undefined
    const nodes = Array.from(document.querySelectorAll('.about-page [data-reveal]'))
    const reveal = (node) => node.setAttribute('data-visible', 'true')

    if (prefersReducedMotion() || !hasIntersectionObserver()) {
      nodes.forEach(reveal)
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target)
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' })

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [ready])
}

export function useInViewOnce(threshold = 0.35) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => !hasIntersectionObserver())

  useEffect(() => {
    const node = ref.current
    if (!node || !hasIntersectionObserver()) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, { threshold })
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

export function useCountUp(target, active, duration = 1400) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active || typeof target !== 'number') return undefined
    let frame
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, active, duration])

  if (typeof target === 'number' && prefersReducedMotion()) return target
  return value
}
