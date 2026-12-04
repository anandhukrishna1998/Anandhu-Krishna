import type { MouseEvent } from 'react'
import { Link } from 'react-router'

import { ThemeTransitionCard } from '../components/ThemeTransitionCard'
import { ArrowLeft, Moon, Sun } from '../components/icons'
import { Lines, Reveal } from '../components/motion'
import { useLocale } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { themeTransitions } from '../lib/themeTransition'

export function Transitions() {
  const { content } = useLocale()
  const { copy } = content
  const { theme, transition, setTheme } = useTheme()
  const text = copy.transitions
  const item = text.items[transition]

  function apply(next: 'light' | 'dark', event: MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    setTheme(next, {
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    })
  }

  const liveButton =
    'inline-flex h-10 items-center justify-center gap-2 rounded-full border border-bg/30 px-4 text-[12.5px] font-medium text-bg transition-colors hover:bg-bg hover:text-fg disabled:cursor-not-allowed disabled:opacity-35'

  return (
    <article className="page-shell pb-24 pt-28 sm:pt-36">
      <Link to="/" className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" />
        {copy.common.back}
      </Link>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[13px] text-muted">
            <span className="round size-1.5 shrink-0 rounded-full bg-accent" />
            {text.eyebrow}
          </p>
          <Lines
            as="h1"
            className="font-display mt-5 text-balance text-[clamp(46px,9vw,132px)]"
            lines={text.titleLines}
          />
        </div>
        <Reveal delay={0.15} className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-2">
          <p>{text.intro}</p>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mt-14">
        <div className="rounded-[32px] bg-fg p-6 text-bg sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="min-w-0">
              <p className="text-[12px] uppercase tracking-[0.12em] text-bg/55">{text.current}</p>
              <p className="font-display mt-2 text-balance text-[clamp(28px,4.5vw,54px)]">{item.name}</p>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-bg/70">{text.liveIntro}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[12px] text-bg/55">{text.live}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={(event) => apply('dark', event)}
                  disabled={theme === 'dark'}
                  className={liveButton}
                >
                  <Moon className="size-3.5" aria-hidden />
                  {text.toDark}
                </button>
                <button
                  type="button"
                  onClick={(event) => apply('light', event)}
                  disabled={theme === 'light'}
                  className={liveButton}
                >
                  <Sun className="size-3.5" aria-hidden />
                  {text.toLight}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="wide-lab-grid mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {themeTransitions.map((id, index) => (
          <ThemeTransitionCard key={id} id={id} index={index} />
        ))}
      </div>

      <Reveal delay={0.1} className="mt-14 max-w-3xl border-t border-line pt-8">
        <p className="text-[14px] leading-relaxed text-muted">{text.note}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-faint">{text.reduced}</p>
      </Reveal>
    </article>
  )
}
