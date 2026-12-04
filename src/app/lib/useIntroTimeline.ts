import { useCallback, useEffect, useState } from 'react'

import type { IntroId } from '../../data/types'
import { introCountMs, introExitMs } from './intro'

export type IntroPhase = 'idle' | 'counting' | 'exiting' | 'done'

type Options = {
  /** Start counting as soon as the loading page mounts. */
  auto?: boolean
  /** Reduced motion: skip the count and the exit, the page is simply there. */
  instant?: boolean
}

/**
 * The one clock for the loading page and for the studies at /intro-lab: count
 * 1–100, then the chosen exit, then done. Both callers used to own a copy of
 * this sequence, which is exactly how two timelines drift apart.
 */
export function useIntroTimeline(id: IntroId, { auto = false, instant = false }: Options = {}) {
  const [phase, setPhase] = useState<IntroPhase>(auto ? 'counting' : 'idle')
  // The loader never rests at 100: the page starts at 1 and 100 starts the
  // exit, so an idle study shows the loading page's first state.
  const [count, setCount] = useState(1)
  // A new run restarts the count even while one is already playing.
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (phase !== 'counting') return
    if (instant) {
      setCount(100)
      setPhase('exiting')
      return
    }
    // A clock, not a frame loop: the count still advances when rAF is paused
    // in a hidden tab, and it always agrees with the timer that ends it.
    const started = performance.now()
    const tick = window.setInterval(() => {
      const progress = Math.min(1, (performance.now() - started) / introCountMs)
      setCount(Math.max(1, Math.round(progress * 100)))
    }, 30)
    const exit = window.setTimeout(() => {
      setCount(100)
      setPhase('exiting')
    }, introCountMs)
    return () => {
      window.clearInterval(tick)
      window.clearTimeout(exit)
    }
  }, [phase, run, instant])

  useEffect(() => {
    if (phase !== 'exiting') return
    const done = window.setTimeout(() => setPhase('done'), instant ? 0 : introExitMs[id] + 120)
    return () => window.clearTimeout(done)
  }, [phase, id, instant])

  const play = useCallback(() => {
    setCount(1)
    setRun((value) => value + 1)
    setPhase('counting')
  }, [])

  return { phase, count, play, run }
}
