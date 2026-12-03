import { animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'

// A short counted reveal on first visit per tab. Everything is skipped when the
// user prefers reduced motion. The overlay leaves on a timer rather than on an
// exit animation: a background or throttled tab must never be left with a
// full-screen layer over the page.
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('preloaded')
  })
  const [leaving, setLeaving] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    const controls = animate(0, 100, { duration: 1.1, ease: [0.4, 0, 0.2, 1], onUpdate: (v) => setCount(Math.round(v)) })
    const leave = window.setTimeout(() => {
      setLeaving(true)
      sessionStorage.setItem('preloaded', '1')
    }, 1500)
    const remove = window.setTimeout(() => setVisible(false), 2400)
    return () => {
      controls.stop()
      window.clearTimeout(leave)
      window.clearTimeout(remove)
      document.body.style.overflow = ''
    }
  }, [visible])

  if (!visible) return null

  return (
    <motion.div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-end justify-between bg-fg p-6 text-bg sm:p-10 ${leaving ? 'pointer-events-none' : ''}`}
      initial={false}
      animate={{ y: leaving ? '-100%' : '0%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="font-display text-[28px] sm:text-[40px]">
        {site.name}
      </motion.p>
      <p className="font-display tabular-nums text-[80px] leading-none sm:text-[140px]">{count}</p>
    </motion.div>
  )
}
