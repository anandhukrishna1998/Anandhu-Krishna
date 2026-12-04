import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import type { IntroId, IntroNameId } from '../../data/types'
import { IntroStudy } from '../components/IntroStudy'
import { ArrowLeft, ArrowUpRight } from '../components/icons'
import { Lines, Reveal } from '../components/motion'
import { useLocale } from '../lib/i18n'
import { introNames, intros, markIntroSeen, readIntro, readIntroName, saveIntro, saveIntroName } from '../lib/intro'

/**
 * Two sets of studies of the loading page: the exit that hands it over, and
 * where the name sits behind the tandem pair. Each card previews its own option
 * with the choice made on the other axis, so any pair can be compared, used and
 * then watched full size.
 */
export function IntroLab() {
  const { content } = useLocale()
  const { copy } = content
  const t = copy.intro
  const [chosenExit, setChosenExit] = useState(readIntro)
  const [chosenName, setChosenName] = useState(readIntroName)

  // A direct visit to the lab has already skipped the loading page: going home
  // from here must not replay it. "See it full size" is a full document load,
  // so that one still shows the chosen intro.
  useEffect(() => {
    markIntroSeen()
  }, [])

  function chooseExit(id: IntroId) {
    saveIntro(id)
    setChosenExit(id)
  }

  function chooseName(id: IntroNameId) {
    saveIntroName(id)
    setChosenName(id)
  }

  return (
    <article className="page-shell pb-24 pt-28 sm:pt-36">
      <div className="flex items-center justify-between gap-6">
        <Link
          to="/"
          className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4" />
          {copy.common.back}
        </Link>
        {/* A full document load, so the chosen intro actually runs: an in-app
            navigation would open straight onto the page. */}
        <a
          href="/"
          className="link-draw inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-fg"
        >
          {t.open}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[13px] text-muted">
            <span className="round size-1.5 shrink-0 rounded-full bg-accent" />
            {t.eyebrow}
          </p>
          <Lines
            as="h1"
            className="font-display mt-5 text-balance text-[clamp(46px,9vw,132px)]"
            lines={t.titleLines}
          />
        </div>
        <Reveal delay={0.15} className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-2">
          <p>{t.intro}</p>
        </Reveal>
      </div>

      <h2 className="font-display mt-16 text-balance text-[32px] sm:text-[44px]">{t.exitsTitle}</h2>
      <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {intros.map((id, index) => (
          <IntroStudy
            key={id}
            index={index}
            aside={t.aside}
            title={t.items[id].name}
            description={t.items[id].description}
            how={t.items[id].how}
            intro={id}
            nameStyle={chosenName}
            chosen={chosenExit === id}
            onUse={() => chooseExit(id)}
            labels={{ play: t.play, replay: t.replay, use: t.use, inUse: t.inUse }}
          />
        ))}
      </ul>

      <section className="mt-20 border-t border-line pt-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <Lines
            as="h2"
            className="font-display text-balance text-[clamp(34px,5.4vw,72px)]"
            lines={t.namesTitleLines}
          />
          <p className="max-w-md text-pretty text-[15.5px] leading-relaxed text-muted">{t.namesIntro}</p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {introNames.map((id, index) => (
            <IntroStudy
              key={id}
              index={index}
              aside={t.namesAside}
              title={t.names[id].name}
              description={t.names[id].description}
              intro={chosenExit}
              nameStyle={id}
              chosen={chosenName === id}
              onUse={() => chooseName(id)}
              labels={{ play: t.play, replay: t.replay, use: t.useName, inUse: t.nameInUse }}
              nameStudy
            />
          ))}
        </ul>
      </section>

      <Reveal delay={0.1} className="mt-14 max-w-3xl border-t border-line pt-8">
        <p className="text-[14px] leading-relaxed text-muted">{t.note}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-faint">{t.reduced}</p>
      </Reveal>
    </article>
  )
}
