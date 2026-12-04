import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

import type { ThemeTransitionId } from '../../data/types'
import { cx } from '../lib/cx'
import { useLocale } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { Check, Moon, Sun } from './icons'

type Tone = 'light' | 'dark'

const directionButton =
  'inline-flex h-9 min-w-0 items-center justify-center gap-1.5 rounded-full border border-line-strong px-2.5 text-[11.5px] font-medium text-muted transition-colors hover:border-fg hover:text-fg disabled:cursor-not-allowed disabled:opacity-35 sm:text-[12px]'

/** Longer than every effect's 760ms, so the timer only covers a lost event. */
const stageFallbackMs = 900

/** A paper/ink stage used for both the current and incoming themes. */
function Scene({ tone, index }: { tone: Tone; index: number }) {
  const dark = tone === 'dark'
  return (
    <div className={cx('flex h-full w-full flex-col justify-between p-4 sm:p-5', dark ? 'stage-dark' : 'stage-light')}>
      <div className="flex items-center justify-between">
        {dark ? <Moon className="size-3.5" aria-hidden /> : <Sun className="size-3.5" aria-hidden />}
        <span className="stage-index">0{index + 1}</span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <span className="stage-display">Aa</span>
        <span className="stage-rule" aria-hidden />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="stage-lines w-full max-w-[68%]" aria-hidden>
          <span className="w-[72%]" />
          <span className="w-[48%]" />
          <span className="w-[60%]" />
        </div>
        <span className="stage-disc" aria-hidden />
      </div>
    </div>
  )
}

export function ThemeTransitionCard({ id, index }: { id: ThemeTransitionId; index: number }) {
  const { content } = useLocale()
  const { copy } = content
  const { transition: selected, setTransition } = useTheme()
  const reduce = useReducedMotion()
  const [dark, setDark] = useState(false)
  const [run, setRun] = useState(0)
  const [incoming, setIncoming] = useState<{ tone: Tone; direction: 'to-dark' | 'to-light' } | null>(null)
  const item = copy.transitions.items[id]

  function show(next: Tone) {
    if ((next === 'dark') === dark || incoming) return
    if (reduce) {
      setDark(next === 'dark')
      return
    }
    setRun((value) => value + 1)
    setIncoming({ tone: next, direction: next === 'dark' ? 'to-dark' : 'to-light' })
  }

  function finish() {
    if (!incoming) return
    setDark(incoming.tone === 'dark')
    setIncoming(null)
  }

  // animationend can be lost when a background tab pauses the animation.
  // Commit the incoming scene on a timer too, so a stage can never stay stuck.
  useEffect(() => {
    if (!incoming) return
    const timer = window.setTimeout(() => {
      setDark(incoming.tone === 'dark')
      setIncoming(null)
    }, stageFallbackMs)
    return () => window.clearTimeout(timer)
  }, [incoming])

  return (
    <li
      className={cx(
        'flex min-w-0 flex-col rounded-card border bg-surface/50 p-3 sm:p-4',
        selected === id ? 'border-accent/60' : 'border-line',
      )}
    >
      <div aria-hidden="true" className="stage-stage relative aspect-[1.5] overflow-hidden rounded-[20px]">
        <Scene tone={dark ? 'dark' : 'light'} index={index} />
        {incoming && (
          <div
            key={`${id}-${run}`}
            aria-hidden
            data-direction={incoming.direction}
            onAnimationEnd={finish}
            className={cx('stage-incoming absolute inset-0 z-10', `stage-enter-${id}`)}
          >
            <Scene tone={incoming.tone} index={index} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 pt-4">
        <p className="text-[11px] tabular-nums text-faint">0{index + 1}</p>
        <p className="text-[10px] uppercase tracking-[0.14em] text-faint">View Transitions</p>
      </div>
      <h2 className="font-display mt-2 text-balance text-[24px] sm:text-[28px]">{item.name}</h2>
      <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted">{item.description}</p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => show('dark')}
          disabled={dark || Boolean(incoming)}
          aria-label={`${copy.transitions.toDark} — ${item.name}`}
          className={directionButton}
        >
          <Moon className="size-3.5 shrink-0" aria-hidden />
          {copy.transitions.toDark}
        </button>
        <button
          type="button"
          onClick={() => show('light')}
          disabled={!dark || Boolean(incoming)}
          aria-label={`${copy.transitions.toLight} — ${item.name}`}
          className={directionButton}
        >
          <Sun className="size-3.5 shrink-0" aria-hidden />
          {copy.transitions.toLight}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setTransition(id)}
        aria-pressed={selected === id}
        className={cx(
          'mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-[12px] border text-[12.5px] font-medium transition-colors',
          selected === id
            ? 'border-accent/40 bg-accent/[0.06] text-accent'
            : 'border-line-strong text-fg hover:bg-fg hover:text-bg',
        )}
      >
        {selected === id && <Check className="size-3.5" aria-hidden />}
        {selected === id ? copy.transitions.inUse : copy.transitions.use}
      </button>
    </li>
  )
}
