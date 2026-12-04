import { useReducedMotion } from 'motion/react'

import type { IntroId, IntroNameId } from '../../data/types'
import { cx } from '../lib/cx'
import { useContent } from '../lib/i18n'
import { useIntroTimeline } from '../lib/useIntroTimeline'
import { HeroField } from './HeroField'
import { Check, Play } from './icons'
import { IntroLoader } from './IntroLoader'
import { IntroScene } from './IntroScene'

const action =
  'inline-flex h-10 min-w-0 items-center justify-center gap-1.5 rounded-[12px] border px-2 text-[11.5px] font-medium leading-tight transition-colors'

type Props = {
  index: number
  aside: string
  title: string
  description: string
  how?: string
  intro: IntroId
  nameStyle: IntroNameId
  chosen: boolean
  onUse: () => void
  labels: { play: string; replay: string; use: string; inUse: string }
  /**
   * A name placement study: phone proportions, because the vertical choice only
   * reads there, and its first frame held at rest so the three placements read
   * as three different options.
   */
  nameStudy?: boolean
}

/**
 * One study card: the real loading page and one option at card scale. The exit
 * and the name placement are separate options, so a card previews its own
 * option with the one chosen on the other axis.
 */
export function IntroStudy({
  index,
  aside,
  title,
  description,
  how,
  intro,
  nameStyle,
  chosen,
  onUse,
  labels,
  nameStudy = false,
}: Props) {
  const { site } = useContent()
  const reduce = useReducedMotion() ?? false
  const { phase, count, play, run } = useIntroTimeline(intro, { instant: reduce })

  return (
    <li
      className={cx(
        'flex min-w-0 flex-col rounded-card border bg-surface/50 p-3 sm:p-4',
        chosen ? 'border-accent/60' : 'border-line',
      )}
    >
      <div
        className={cx('intro-stage overflow-hidden rounded-[20px]', nameStudy ? 'aspect-[3/4]' : 'aspect-[1.5]')}
        aria-hidden
      >
        <div className="intro-stage__page">
          {/* The hero itself, not a lookalike. It mounts once a study is
              played, so six idle cards do not animate six fields. */}
          {phase !== 'idle' && <HeroField />}
          <p className="intro-stage__ink">
            {site.name.split(' ').map((word) => (
              <span key={word}>{word.toUpperCase()}</span>
            ))}
          </p>
        </div>
        {phase !== 'done' && (
          <IntroLoader
            /* A new run remounts the loader, so the count, the photograph's
               push-in and the emerge placement start again. */
            key={run}
            intro={intro}
            phase={phase}
            stage
            hold={nameStudy}
            exiting={phase === 'exiting'}
          >
            <IntroScene intro={intro} nameStyle={nameStyle} count={count} />
          </IntroLoader>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 pt-4">
        <p className="text-[11px] tabular-nums text-faint">{String(index + 1).padStart(2, '0')}</p>
        <p className="text-[10px] uppercase tracking-[0.14em] text-faint">{aside}</p>
      </div>
      <h3 className="font-display mt-2 text-balance text-[24px] sm:text-[28px]">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{description}</p>
      {how ? <p className="mt-3 border-t border-line pt-3 text-[11.5px] leading-relaxed text-faint">{how}</p> : null}

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={play}
          className={cx(action, 'border-line-strong text-fg hover:bg-fg hover:text-bg')}
        >
          <Play className="size-3.5 shrink-0" aria-hidden />
          {phase === 'idle' ? labels.play : labels.replay}
        </button>
        <button
          type="button"
          onClick={onUse}
          aria-pressed={chosen}
          className={cx(
            action,
            chosen
              ? 'border-accent/40 bg-accent/[0.06] text-accent'
              : 'border-line-strong text-muted hover:border-fg hover:text-fg',
          )}
        >
          {chosen && <Check className="size-3.5 shrink-0" aria-hidden />}
          {chosen ? labels.inUse : labels.use}
        </button>
      </div>
    </li>
  )
}
