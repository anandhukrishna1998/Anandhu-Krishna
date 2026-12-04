import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

import type { ThemeTransitionId } from '../../data/types'
import { readPreference, writePreference } from './storage'
import { resolveTheme } from './themeDefault'
import { parseThemeTransition } from './themeTransition'

export type Theme = 'light' | 'dark'

interface ThemeChangeOptions {
  x?: number
  y?: number
}

interface ThemeValue {
  theme: Theme
  transition: ThemeTransitionId
  setTransition: (transition: ThemeTransitionId) => void
  setTheme: (theme: Theme, options?: ThemeChangeOptions) => void
  toggleTheme: (origin?: { x: number; y: number }) => void
}

function initialTheme(): Theme {
  // A saved choice wins; a first visit starts on the ink side.
  return resolveTheme(readPreference('theme'))
}

function initialTransition(): ThemeTransitionId {
  return parseThemeTransition(readPreference('theme-transition'))
}

function prefersLessMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(initialTheme)
  const [transition, setTransitionState] = useState<ThemeTransitionId>(initialTransition)
  // One theme transition at a time: a second click while the snapshots are
  // animating would otherwise start a competing transition mid-flight.
  const running = useRef(false)

  const setTheme = useCallback(
    (next: Theme, options: ThemeChangeOptions = {}) => {
      if (next === theme || running.current) return
      writePreference('theme', next)

      // No View Transitions API, or the OS asks for less motion: the theme
      // still changes, it just changes instantly. The transition is a bonus.
      if (typeof document.startViewTransition !== 'function' || prefersLessMotion()) {
        setThemeState(next)
        return
      }

      const root = document.documentElement
      const x = options.x ?? window.innerWidth / 2
      const y = options.y ?? window.innerHeight / 2
      const choice = transition
      const direction = next === 'dark' ? 'to-dark' : 'to-light'

      const cleanup = () => {
        delete root.dataset.themeTransition
        delete root.dataset.themeDirection
        root.style.removeProperty('--theme-x')
        root.style.removeProperty('--theme-y')
        running.current = false
      }

      // The attributes only style the view-transition pseudo-elements, never
      // the page; the origin feeds the circular reveal. flushSync commits the
      // new theme before the browser captures the incoming snapshot.
      running.current = true
      root.dataset.themeTransition = choice
      root.dataset.themeDirection = direction
      root.style.setProperty('--theme-x', `${x}px`)
      root.style.setProperty('--theme-y', `${y}px`)

      try {
        const view = document.startViewTransition(() => {
          flushSync(() => setThemeState(next))
        })
        void view.finished.catch(() => {}).finally(cleanup)
      } catch {
        cleanup()
        setThemeState(next)
      }
    },
    [theme, transition],
  )

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      setTheme(theme === 'dark' ? 'light' : 'dark', origin)
    },
    [setTheme, theme],
  )

  const setTransition = useCallback((next: ThemeTransitionId) => {
    setTransitionState(next)
    writePreference('theme-transition', next)
  }, [])

  // The theme must be on the root before the incoming snapshot is taken, so
  // this is a layout effect rather than a passive one.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme)
    // Read the token rather than spelling the colour a second time here.
    const background = getComputedStyle(root).getPropertyValue('--color-bg').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background)
  }, [theme])

  const value = useMemo(
    () => ({ theme, transition, setTransition, setTheme, toggleTheme }),
    [theme, transition, setTransition, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeValue {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used inside ThemeProvider')
  return value
}
