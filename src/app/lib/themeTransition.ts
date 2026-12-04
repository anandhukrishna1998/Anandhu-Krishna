import type { ThemeTransitionId } from '../../data/types'

// The list and the union are kept together: adding an id to the union without
// adding it here is now a type error.
const transitionIds: Record<ThemeTransitionId, true> = {
  slide: true,
  circle: true,
  wipe: true,
  curtain: true,
  blur: true,
  flip: true,
}

export const themeTransitions = Object.keys(transitionIds) as ThemeTransitionId[]

export const defaultThemeTransition: ThemeTransitionId = 'slide'

/** A saved value may be stale or hand-edited; only the six known ids pass. */
export function parseThemeTransition(value: string | null | undefined): ThemeTransitionId {
  return themeTransitions.includes(value as ThemeTransitionId)
    ? (value as ThemeTransitionId)
    : defaultThemeTransition
}
