import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { content as en } from '../../data/en'
import { content as fr } from '../../data/fr'
import type { Content } from '../../data/types'
import { readPreference, writePreference } from './storage'

export type Locale = 'en' | 'fr'

const dictionaries: Record<Locale, Content> = { en, fr }
const intlLocales: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR' }

function initialLocale(): Locale {
  const saved = readPreference('locale')
  if (saved === 'en' || saved === 'fr') return saved
  // The site is for Paris: a French browser gets French first.
  return typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

interface LocaleValue {
  locale: Locale
  intlLocale: string
  content: Content
  toggleLocale: () => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)
  const content = dictionaries[locale]

  const toggleLocale = useCallback(() => {
    const next = locale === 'en' ? 'fr' : 'en'
    setLocaleState(next)
    writePreference('locale', next)
  }, [locale])

  useEffect(() => {
    document.documentElement.lang = locale
    // The title belongs to the route (PageTitle in App.tsx).
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.copy.meta.description)
  }, [locale, content])

  const value = useMemo(
    () => ({ locale, intlLocale: intlLocales[locale], content, toggleLocale }),
    [locale, content, toggleLocale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return value
}

export function useContent(): Content {
  return useLocale().content
}
