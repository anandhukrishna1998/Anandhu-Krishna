import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'
import { useLocalTime } from '../lib/useLocalTime'

export function Nav() {
  const time = useLocalTime()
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

  const link = (to: string, label: string, className?: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => {
        // Hash links always match "/" for NavLink, so match them ourselves:
        // Work also owns the case-study routes, Experience only its own anchor.
        const active =
          to === '/#work'
            ? location.pathname.startsWith('/work') || location.hash === '#work'
            : to === '/#experience'
              ? location.hash === '#experience'
              : isActive || (to !== '/' && location.pathname.startsWith(to))
        return cx('link-draw text-[13px] transition-colors sm:text-[14px]', active ? 'text-fg' : 'text-muted hover:text-fg', className)
      }}
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="whitespace-nowrap text-[14px] font-medium sm:text-[15px]">
          {site.name}
        </Link>
        <nav className="flex items-center gap-3 sm:gap-6">
          {link('/#work', 'Work')}
          {link('/#experience', 'Experience', 'hidden sm:inline')}
          {link('/about', 'About')}
          <a href={`mailto:${site.email}`} className="link-draw text-[13px] text-muted transition-colors hover:text-fg sm:text-[14px]">
            Contact
          </a>
          <span className="hidden whitespace-nowrap text-[13px] tabular-nums text-faint md:inline">
            {site.city} {time}
          </span>
        </nav>
      </div>
    </header>
  )
}
