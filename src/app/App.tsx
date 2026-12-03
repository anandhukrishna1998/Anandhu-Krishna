import { MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { ease } from './lib/ease'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    // A cross-page link mounts the new page in the same commit, but keep
    // looking briefly so a slow first paint cannot swallow the jump.
    let cancelled = false
    let attempts = 0
    let timer = 0
    const look = () => {
      if (cancelled) return
      const target = document.querySelector(hash)
      if (target) {
        // Smooth scrolling is inert in a hidden tab, so jump instead there.
        if (document.hidden) window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 80) })
        else target.scrollIntoView({ behavior: 'smooth' })
        return
      }
      if (attempts++ < 20) timer = window.setTimeout(look, 50)
    }
    look()
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname, hash])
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
      <Routes location={location}>
        <Route index element={<Home />} />
        <Route path="work/:slug" element={<Work />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.main>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Preloader />
        <ScrollManager />
        <Nav />
        <Pages />
        <Footer />
      </MotionConfig>
    </BrowserRouter>
  )
}
