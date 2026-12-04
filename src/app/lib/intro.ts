import { useEffect, useState } from 'react'

import type { IntroId, IntroNameId } from '../../data/types'
import { readPreference, writePreference } from './storage'

// The list, the study order and the saved preference share this order.
const introIds: Record<IntroId, true> = {
  bloom: true,
  curtain: true,
  split: true,
  lift: true,
  type: true,
}

export const intros = Object.keys(introIds) as IntroId[]
// The site owner chose the type-led exit from the studies: the loading page
// opens with it, and any later choice in the lab wins.
export const defaultIntro: IntroId = 'type'

/**
 * The count runs 1 to 100 before any exit starts. Two and a half seconds lets
 * the photograph register without holding the page; the studies at /intro-lab
 * share this clock, so a replay is the real loading page.
 */
export const introCountMs = 2500

/** Each exit's length; the same numbers are the stylesheet's durations. */
export const introExitMs: Record<IntroId, number> = {
  bloom: 1100,
  curtain: 1200,
  split: 1100,
  lift: 1150,
  type: 1150,
}

/** A saved value may be stale or hand-edited; only a known id passes. */
function pick<T extends string>(value: string | null | undefined, ids: T[], fallback: T): T {
  return ids.includes(value as T) ? (value as T) : fallback
}

export const parseIntro = (value: string | null | undefined) => pick(value, intros, defaultIntro)
export const readIntro = () => parseIntro(readPreference('intro'))
export const saveIntro = (id: IntroId) => writePreference('intro', id)

// Where the name sits behind the tandem pair. The loading page uses the chosen
// placement; the second set of studies at /intro-lab compares them.
const introNameIds: Record<IntroNameId, true> = {
  held: true,
  horizon: true,
  emerge: true,
}

export const introNames = Object.keys(introNameIds) as IntroNameId[]
export const defaultIntroName: IntroNameId = 'held'

export const parseIntroName = (value: string | null | undefined) =>
  pick(value, introNames, defaultIntroName)
export const readIntroName = () => parseIntroName(readPreference('intro-name'))
export const saveIntroName = (id: IntroNameId) => writePreference('intro-name', id)

const introRevealEvent = 'portfolio:reveal'

// Seen once per document: a reload is a page load and shows the loading page
// again, while an in-app navigation opens straight onto the page. A module
// flag is exactly that lifetime; sessionStorage would survive a reload.
let seen = false

/**
 * The intro runs on every page load and never with less motion. A visitor who
 * asked for reduced motion gets the page immediately, and the photo is not
 * fetched at all.
 */
export function introPending(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return !seen
}

export function markIntroSeen(): void {
  seen = true
}

/** The loader hands the page over: the hero beneath opens on this event. */
export function announceReveal(): void {
  window.dispatchEvent(new Event(introRevealEvent))
}

/**
 * Whether the page beneath the loader may open. On a first visit this waits for
 * the loader's hand-off; afterwards it is true immediately. The fallback covers
 * a hand-off that was lost with the overlay, so the page can never stay hidden.
 */
export function useRevealed(): { revealed: boolean; staged: boolean } {
  // Captured on the first render: whether this document load opened on the
  // loading page. Home uses it to keep its hand-off choreography off an in-app
  // navigation, which has nothing to hand off from.
  const [staged] = useState(introPending)
  const [revealed, setRevealed] = useState(!staged)

  useEffect(() => {
    if (revealed) return
    const open = () => setRevealed(true)
    window.addEventListener(introRevealEvent, open)
    // The longest intro — count plus exit — still ends well inside this.
    const fallback = window.setTimeout(open, introCountMs + 1600)
    return () => {
      window.removeEventListener(introRevealEvent, open)
      window.clearTimeout(fallback)
    }
  }, [revealed])

  return { revealed, staged }
}
