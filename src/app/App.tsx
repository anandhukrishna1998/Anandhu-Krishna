import { MotionConfig, motion } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { ease } from './lib/ease'
import { LocaleProvider, useLocale } from './lib/i18n'
import { ThemeProvider } from './lib/theme'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Work } from './pages/Work'

const OpenSource = lazy(() => import('./pages/OpenSource').then(({ OpenSource }) => ({ default: OpenSource })))
const Transitions = lazy(() => import('./pages/Transitions').then(({ Transitions }) => ({ default: Transitions })))
const IntroLab = lazy(() => import('./pages/IntroLab').then(({ IntroLab }) => ({ default: IntroLab })))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    // The target is part of the page that just committed, and every image
    // reserves its frame, so one lookup is enough. A hand-edited hash can be an
    // invalid selector; that must not break navigation.
    let target: Element | null = null
    try {
      target = document.querySelector(hash)
    } catch {
      target = null
    }
    if (!target) return
    // Smooth scrolling is inert in a hidden tab, so jump instead there.
    if (document.hidden) window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 80) })
    else target.scrollIntoView({ behavior: 'smooth' })
  }, [pathname, hash])
  return null
}

function RouteFallback() {
  return (
    <div className="page-shell pt-36" aria-hidden>
      <div className="h-10 w-44 animate-pulse rounded bg-line/60" />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="aspect-[16/9] animate-pulse rounded-image bg-line/50" />
        <div className="h-40 animate-pulse rounded-card bg-line/40" />
      </div>
    </div>
  )
}

/**
 * One owner for the document title: the site title at home, the page's own
 * subject everywhere else, so a shared case-study link opens with its name.
 * The i18n provider no longer sets a title, or the two effects would race.
 */
function PageTitle() {
  const { content } = useLocale()
  const { pathname } = useLocation()
  useEffect(() => {
    const { site, projects, copy } = content
    const project = projects.find((item) => `/work/${item.slug}` === pathname)
    let section: string | undefined
    if (project) section = project.title
    else if (pathname === '/about') section = copy.nav.about
    else if (pathname === '/open-source') section = copy.home.openSource.replace(/\.$/, '')
    else if (pathname === '/transitions') section = copy.transitions.eyebrow
    else if (pathname === '/intro-lab') section = copy.home.introStudies
    document.title = section ? `${section} — ${site.name}` : copy.meta.title
  }, [pathname, content])
  return null
}

function Pages() {
  const location = useLocation()
  // The previous page is replaced immediately and the new one fades in. There
  // is no exit animation to wait for, so a throttled or hidden tab can never be
  // left on a blank screen.
  return (
    <motion.main
      key={location.pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease }}
    >
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="work/:slug" element={<Work />} />
          <Route path="about" element={<About />} />
          <Route path="open-source" element={<OpenSource />} />
          <Route path="transitions" element={<Transitions />} />
          <Route path="intro-lab" element={<IntroLab />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </motion.main>
  )
}

function Shell() {
  const { pathname } = useLocation()
  // The lab is a full-height experience with its own chrome; the site header,
  // footer and loading page would cover the stage.
  const bare = pathname === '/intro-lab'
  return (
    <>
      {!bare && <Preloader />}
      <PageTitle />
      <ScrollManager />
      {!bare && <Nav />}
      <Pages />
      {!bare && <Footer />}
    </>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <BrowserRouter>
          <MotionConfig reducedMotion="user">
            <Shell />
          </MotionConfig>
        </BrowserRouter>
      </LocaleProvider>
    </ThemeProvider>
  )
}
