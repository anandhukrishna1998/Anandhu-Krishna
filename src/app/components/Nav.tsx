import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { cx } from '../lib/cx'
import { useLocale } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { Moon, Sun } from './icons'

export function Nav() {
  const { content, locale, toggleLocale } = useLocale()
  const { theme, toggleTheme } = useTheme()
  const { site, copy } = content
  const location = useLocation()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // One owner for the visible state and aria-current. Hash links always match
  // "/" for NavLink, so the whole header is plain links: Work also owns the
  // case-study routes, Experience only its own anchor.
  const isCurrent = (to: string) => {
    if (to === '/#work') return location.pathname.startsWith('/work') || location.hash === '#work'
    if (to === '/#experience') return location.hash === '#experience'
    if (to === '/#contact') return location.hash === '#contact'
    return to !== '/' && location.pathname.startsWith(to)
  }

  const link = (to: string, label: string, className?: string) => {
    const active = isCurrent(to)
    return (
      <Link
        key={to}
        to={to}
        // An anchor into the home page is the current location, not a page.
        aria-current={active ? (to.startsWith('/#') ? 'location' : 'page') : undefined}
        className={cx('link-draw whitespace-nowrap text-[13px] transition-colors sm:text-[14px]', active ? 'text-fg' : 'text-muted hover:text-fg', className)}
      >
        {label}
      </Link>
    )
  }

  const control = 'grid size-7 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-fg'

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && '-translate-y-full focus-within:translate-y-0',
      )}
    >
      <div className="page-shell flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="whitespace-nowrap text-[14px] font-medium sm:text-[15px]">
          {site.name}
        </Link>
        <nav className="flex items-center gap-1 sm:gap-6">
          {link('/#work', copy.nav.work)}
          {link('/#experience', copy.nav.experience, 'hidden sm:inline')}
          {link('/about', copy.nav.about, 'hidden min-[390px]:inline')}
          {/* Contact is a path to the footer form, not a second mail action.
              It stays visible on small screens; About waits for the next breakpoint. */}
          {link('/#contact', copy.nav.contact)}
          <div className="flex items-center gap-0.5 sm:ml-1 sm:border-l sm:border-line sm:pl-4">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={copy.nav.switchTo}
              title={copy.nav.switchTo}
              className={cx(control, 'text-[11.5px] font-medium tracking-wide')}
            >
              <span lang={locale === 'en' ? 'fr' : 'en'}>{locale === 'en' ? 'FR' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={(event) => {
                const box = event.currentTarget.getBoundingClientRect()
                toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
              }}
              aria-label={theme === 'dark' ? copy.nav.light : copy.nav.dark}
              title={theme === 'dark' ? copy.nav.light : copy.nav.dark}
              className={control}
            >
              {theme === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
