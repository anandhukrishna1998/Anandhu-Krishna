import { useLayoutEffect, useRef, useState } from 'react'

import type { IntroId, IntroNameId } from '../../data/types'
import { cx } from '../lib/cx'
import { useContent } from '../lib/i18n'

const PHOTO = '/images/anandhu-skydive-hero.webp'
// The tandem pair cut from the plate: the name sits behind the two of them
// instead of being pasted over the photograph.
const CUTOUT = '/images/anandhu-skydive-cutout.webp'

/**
 * The name is one setting, not one size per line: both words share the type
 * size of the wider one, which is what paints at 60% of the loading page's
 * width. A 100px probe gives the ratio between that size and the painted
 * width; offsetWidth is a layout measure, so an exit transform on an ancestor
 * can never skew a re-measurement.
 */
function FitName({ name }: { name: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<number>()

  useLayoutEffect(() => {
    let alive = true
    const measure = () => {
      const outer = box.current
      if (!alive || !outer) return
      // The plate is the screen, and the widest line is 60% of it.
      const target = outer.clientWidth * 0.6
      if (target <= 0) return
      // One detached probe per word carries the type styles for a single
      // measurement, so React owns the inline size of the painted lines and
      // nothing clears them again. width:max-content keeps a probe at the
      // text's own width even on a phone, where a 100px word is wider than
      // the viewport.
      const probes = name.split(' ').map((word) => {
        const probe = document.createElement('span')
        probe.className = 'intro-loader__letters'
        probe.textContent = word.toUpperCase()
        probe.style.position = 'absolute'
        probe.style.left = '-10000px'
        probe.style.top = '0'
        probe.style.width = 'max-content'
        probe.style.fontSize = '100px'
        probe.style.visibility = 'hidden'
        document.body.appendChild(probe)
        return probe
      })
      const widest = Math.max(...probes.map((probe) => probe.offsetWidth))
      probes.forEach((probe) => probe.remove())
      if (widest > 0) setSize((100 * target) / widest)
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (box.current) observer.observe(box.current)
    // The display font can arrive after the first layout.
    void document.fonts?.ready.then(measure).catch(() => {})
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [name])

  const words = name.split(' ')
  const spread = words.length > 1

  return (
    <div ref={box} className="intro-loader__name">
      {words.map((word, index) => (
        <span
          key={word}
          className={cx(
            'intro-loader__line',
            spread && (index === 0 ? 'intro-loader__line--a' : 'intro-loader__line--b'),
          )}
        >
          <span className="intro-loader__letters" style={size ? { fontSize: `${size}px` } : undefined}>
            {word.toUpperCase()}
          </span>
        </span>
      ))}
    </div>
  )
}

/** The photograph is the page: the plate and a blue-hour veil for the type. */
function Plate() {
  return (
    <div className="intro-loader__plate">
      <img className="intro-loader__photo" src={PHOTO} alt="" fetchPriority="high" decoding="async" />
      {/* A portrait screen shows the photograph as a sharp band across the
          middle of a blurred plate, so the pair and its valley are never a
          colour field on a phone. Hidden on the landscape plate. */}
      <img className="intro-loader__band" src={PHOTO} alt="" decoding="async" />
      <span className="intro-loader__veil" aria-hidden />
    </div>
  )
}

/**
 * The pair, cut out of the plate. Because they are a separate layer above the
 * name, the letters come out from behind their bodies — not over the photo.
 */
function Subject() {
  return (
    <div className="intro-loader__subject">
      <img src={CUTOUT} alt="" fetchPriority="high" decoding="async" />
    </div>
  )
}

type Props = {
  intro: IntroId
  nameStyle: IntroNameId
  count: number
}

/**
 * The loading page: the photograph, the name in white poster type behind the
 * tandem pair, and the count from 1 to 100. The exit styles in
 * src/styles/intro.css animate these same layers, so the studies at
 * /intro-lab are this scene at card scale.
 */
export function IntroScene({ intro, nameStyle, count }: Props) {
  const { site, copy } = useContent()

  const chrome = (
    <div className="intro-loader__chrome">
      <div className="intro-loader__head">
        <span>Portfolio</span>
        <span>{site.location}</span>
      </div>
      <div className="intro-loader__foot">
        <div className="intro-loader__row">
          <p className="intro-loader__count">
            {count}
            <span className="intro-loader__total">/ 100</span>
          </p>
          <p className="intro-loader__caption">{copy.intro.loading}</p>
        </div>
        <div className="intro-loader__meter" aria-hidden>
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </div>
    </div>
  )

  const type = <FitName name={site.name} />

  return (
    <div className="intro-loader__scene" data-name={nameStyle}>
      {/* Two clipped copies of the same plate, name and pair carry the two
          halves of the same name, so the seam runs exactly through the middle
          of the letters. */}
      {intro === 'curtain' || intro === 'split' ? (
        <>
          <div className="intro-loader__panel intro-loader__panel--a">
            <Plate />
            {type}
            <Subject />
          </div>
          <div className="intro-loader__panel intro-loader__panel--b">
            <Plate />
            {type}
            <Subject />
          </div>
          {chrome}
        </>
      ) : (
        <>
          <Plate />
          {type}
          <Subject />
          {chrome}
        </>
      )}
    </div>
  )
}
