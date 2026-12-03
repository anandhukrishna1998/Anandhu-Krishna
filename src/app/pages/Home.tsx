import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { notes, projects, services, site, writing } from '../../data/site'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <HeroField />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1, ease }} className="mb-7">
            <Link
              to={`/work/${site.currently.slug}`}
              className="link-draw inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-fg"
            >
              <span className="round size-1.5 rounded-full bg-accent" />
              {site.currently.label} — {site.currently.title}
              <ArrowUpRight className="size-3.5" />
            </Link>
          </motion.div>
          <h1 className="font-display text-[clamp(64px,13.5vw,210px)]">
            {site.name.split(' ').map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="font-display mt-6 text-[clamp(21px,2.6vw,36px)] text-fg"
          >
            {site.headline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.78, ease }}
            className="mt-9 border-t border-fg/15 pt-6"
          >
            <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start">
              <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted sm:text-[18px]">{site.intro}</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[13px] text-muted lg:justify-items-end lg:text-right">
                {site.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[28px] text-fg/70 sm:text-[36px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              {item}
              <span className="round size-2 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Selected work.']} />
        <div className="mt-6 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-xl text-pretty text-[15px] leading-relaxed text-muted">
            <p>Most of it isn’t public — under agreement, unfinished, or better shown in person. Access by request.</p>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0 text-[13px] tabular-nums text-faint">
            {projects.length} entries, 2017 to now
          </Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] max-w-[460px] rounded-image" strength={6} />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines
              as="h2"
              className="font-display text-balance text-[40px] sm:text-[56px] lg:text-[64px]"
              lines={['Designer first,', 'builder by', 'impatience']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I learned to build because I didn’t want to hand my work to someone else and hope it survived the trip. Close to a decade later I
                work front to back: the interface, the system beneath it, and the small decisions nobody notices until they are wrong.
              </p>
              <p className="mt-4">I care more about how a thing feels than what it’s built with. Based in {site.location}, usually on one big thing at a time.</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Lines as="h2" className="font-display text-[40px] sm:text-[56px]" lines={['What I do.']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Front to back, in one pair of hands. Most projects are two of these.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Notebook */}
      <section id="writing" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="flex items-end justify-between gap-8">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['The notebook.']} />
          <Reveal className="hidden max-w-[280px] text-right text-[13.5px] leading-snug text-muted sm:block">
            On design, building, and the space between. Written to think, not to perform.
          </Reveal>
        </div>
        <ul className="mt-12 border-t border-line">
          {writing.map((note) => (
            <li key={note.title} className="border-b border-line">
              <a
                href={note.href}
                target="_blank"
                rel="noreferrer"
                className="group grid items-center gap-2 py-7 sm:grid-cols-[56px_1fr_auto] sm:gap-6"
              >
                <span className="text-[13px] tabular-nums text-faint">{note.index}</span>
                <span>
                  <span className="font-display block text-[26px] transition-colors group-hover:text-accent sm:text-[34px]">{note.title}</span>
                  <span className="mt-1 block text-[14.5px] text-muted">{note.blurb}</span>
                </span>
                <span className="flex items-center gap-4 text-[13px] text-faint">
                  {note.meta}
                  <span className="grid size-9 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Notes to self */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <Notes />
      </section>

      {/* Investing */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-[13.5px] text-muted">Investing</p>
            <Lines as="h2" className="font-display mt-4 text-[40px] sm:text-[56px]" lines={[site.investing.headline]} />
          </div>
          <div className="lg:pt-8">
            <Reveal>
              <p className="max-w-xl text-pretty text-[17px] leading-relaxed text-muted">{site.investing.body}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <a href={`mailto:${site.email}?subject=What%20I%27m%20building`} className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                Write to me
                <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

// Slow colour fields behind the hero: the accent, a coral and a warm peach,
// blurred and drifting, fading into the paper before the intro line. The
// grain keeps it from reading as a flat gradient.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent_96%)]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease }} className="absolute inset-0">
        <div className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(47_59_255/0.72),transparent)] blur-3xl" />
        <div className="round absolute -top-[10%] left-[-12%] h-[80%] w-[62%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(255_106_61/0.62),transparent)] blur-3xl" />
        <div className="round absolute top-[22%] left-[32%] h-[70%] w-[56%] animate-drift-c rounded-full bg-[radial-gradient(closest-side,rgb(255_196_120/0.7),transparent)] blur-3xl" />
        <div className="round absolute top-[45%] right-[12%] h-[50%] w-[40%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(196_170_255/0.55),transparent)] blur-3xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-6 py-7 text-left">
              <span className="w-10 shrink-0 text-[14px] tabular-nums text-faint">0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[32px] transition-colors sm:text-[44px]', isOpen ? 'text-fg' : 'text-fg/60 group-hover:text-fg')}>
                {s.title}
              </span>
              <span
                className={cx(
                  'grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300',
                  isOpen && 'border-fg bg-fg text-bg',
                )}
              >
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-8 pl-16 text-pretty text-[16px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function Notes() {
  const [index, setIndex] = useState(0)
  const note = notes[index]
  return (
    <div className="rounded-[32px] bg-fg px-6 py-14 text-bg sm:px-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-[12.5px] text-bg/40">Notes to self</p>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease }}
          >
            <p className="font-display mt-5 text-balance text-[30px] leading-[1.1] sm:text-[44px]">“{note.quote}”</p>
            <footer className="mt-8 text-[15px] text-bg/60">
              <span className="text-bg">{site.name}</span> — {note.label}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-10 flex items-center gap-2">
          {notes.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Note ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cx('h-1.5 rounded-[3px] transition-all duration-500', i === index ? 'w-10 bg-bg' : 'w-4 bg-bg/30 hover:bg-bg/50')}
            />
          ))}
          <Magnetic className="ml-auto">
            <button
              type="button"
              onClick={() => setIndex((index + 1) % notes.length)}
              className="grid size-12 place-items-center rounded-[14px] border border-bg/20 transition-colors hover:bg-bg hover:text-fg"
              aria-label="Next note"
            >
              <ArrowUpRight className="size-4 rotate-45" />
            </button>
          </Magnetic>
        </div>
      </div>
    </div>
  )
}
