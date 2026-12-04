import type { CSSProperties, ReactNode } from 'react'

import type { IntroId } from '../../data/types'
import { cx } from '../lib/cx'
import { introExitMs } from '../lib/intro'
import type { IntroPhase } from '../lib/useIntroTimeline'

type Props = {
  intro: IntroId
  exiting: boolean
  /** The study cards carry their phase, so a placement study can hold still. */
  phase?: IntroPhase
  /** The study cards play the same scene at card scale. */
  stage?: boolean
  /** Hold a name study's first frame at rest instead of its end state. */
  hold?: boolean
  children: ReactNode
}

/**
 * The loading frame: one owner for the data attributes the stylesheet keys on
 * and for the exit duration, so the page and the study cards cannot drift.
 */
export function IntroLoader({ intro, exiting, phase, stage = false, hold = false, children }: Props) {
  return (
    <div
      className={cx('intro-loader', stage && 'intro-loader--stage')}
      data-intro={intro}
      data-phase={phase}
      data-hold={hold ? '' : undefined}
      data-exit={exiting ? '' : undefined}
      style={{ '--intro-exit': `${introExitMs[intro]}ms` } as CSSProperties}
      aria-hidden
    >
      {children}
    </div>
  )
}
