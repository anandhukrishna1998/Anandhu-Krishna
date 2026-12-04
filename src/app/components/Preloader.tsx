import { useEffect, useState } from 'react'

import { useContent } from '../lib/i18n'
import { announceReveal, introPending, markIntroSeen, readIntro, readIntroName } from '../lib/intro'
import { useIntroTimeline } from '../lib/useIntroTimeline'
import { IntroLoader } from './IntroLoader'
import { IntroScene } from './IntroScene'

/**
 * The loading page: the skydive photograph, his name in white poster type behind
 * the tandem pair and fitted to 60% of the screen, and a count from 1 to 100.
 * Then one of the five exits in
 * src/styles/intro.css hands the page over. The sequence is driven by one shared
 * timeline, and the loader leaves on a timer rather than on an exit animation:
 * a throttled tab must never be left under a full-screen plate. With reduced
 * motion it never runs at all.
 */
export function Preloader() {
  const { copy } = useContent()
  const [intro] = useState(readIntro)
  const [nameStyle] = useState(readIntroName)
  const [visible, setVisible] = useState(introPending)
  const { phase, count } = useIntroTimeline(intro, { auto: visible })
  const exiting = phase === 'exiting' || phase === 'done'

  useEffect(() => {
    if (phase === 'exiting') {
      markIntroSeen()
      // The page opens as the photograph starts to leave, so the hero's own
      // entrance arrives with the first frame of the exit.
      announceReveal()
    }
    if (phase === 'done') setVisible(false)
  }, [phase])

  useEffect(() => {
    if (!visible) return
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingRight
    // Measure first: once overflow is hidden the bar is already gone and the
    // difference is zero. The padding holds the page still while the plate is
    // up, so nothing jumps sideways when the bar comes back at the hand-off.
    // Overlay scrollbars measure zero, and nothing is reserved for them.
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    // Nothing behind a full-screen plate should take focus or a click.
    const regions = Array.from(document.querySelectorAll<HTMLElement>('main, header, footer'))
    const inertBefore = regions.map((region) => region.inert)
    regions.forEach((region) => {
      region.inert = true
    })
    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPadding
      regions.forEach((region, index) => {
        region.inert = inertBefore[index] ?? false
      })
    }
  }, [visible])

  if (!visible) return null

  return (
    <>
      <IntroLoader intro={intro} exiting={exiting}>
        <IntroScene intro={intro} nameStyle={nameStyle} count={count} />
      </IntroLoader>
      {/* The plate is decorative and the page is inert, so this is the only
          thing a screen reader can reach while the count runs. */}
      <div
        className="sr-only"
        role="progressbar"
        aria-label={copy.intro.loading}
        aria-valuemin={1}
        aria-valuemax={100}
        aria-valuenow={count}
      />
    </>
  )
}
