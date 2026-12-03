import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { education, experience, now, projects, site, writing } from '../../data/site'
import { Capabilities } from '../components/Capabilities'
import { HeroField } from '../components/HeroField'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { ease } from '../lib/ease'

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <HeroField />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1, ease }} className="mb-7">
            <Link
              to={now.href}
              className="link-draw inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-fg"
            >
              <span className="round size-1.5 shrink-0 rounded-full bg-accent" />
              {now.pill} — {now.role}
              <ArrowUpRight className="size-3.5 shrink-0" />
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
              <p className="max-w-lg text-pretty text-[17px] leading-relaxed text-muted sm:text-[18px]">{site.intro}</p>
              <div className="lg:text-right">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[13px] text-muted lg:justify-items-end">
                  {site.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium"
                >
                  Download CV
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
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
            <p>Four projects from enterprise AI, research and big data — with repositories where they’re public.</p>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0 text-[13px] tabular-nums text-faint">
            {projects.length} projects, 2021 to now
          </Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['Experience.']} />
          <Reveal className="pb-1">
            <a href={site.cv} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1.5 text-[14px] font-medium">
              Full CV (PDF)
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
        <ol className="mt-12 border-t border-line">
          {experience.map((role) => (
            <li
              key={`${role.company}-${role.period}`}
              className="grid gap-1 border-b border-line py-7 sm:grid-cols-[140px_1fr] sm:gap-x-8 lg:grid-cols-[170px_1fr_320px]"
            >
              <span className="text-[13px] tabular-nums text-faint">{role.period}</span>
              <div className="min-w-0">
                <span className="font-display block text-[26px] sm:text-[32px]">{role.title}</span>
                <span className="mt-1 block text-[14.5px] text-muted">
                  {role.company} · {role.location}
                </span>
                <span className="mt-2 block max-w-md text-[14px] leading-relaxed text-muted lg:hidden">{role.focus}</span>
              </div>
              <span className="hidden max-w-md self-start text-[14px] leading-relaxed text-muted lg:block lg:justify-self-end lg:text-right">
                {role.focus}
              </span>
            </li>
          ))}
        </ol>
        <Reveal className="mt-6 flex flex-col gap-1 text-[14px] text-muted sm:flex-row sm:items-baseline sm:gap-3">
          <span className="text-faint">Education</span>
          <span>
            {education.degree} · {education.school.split(' — ')[0]}, {education.period}
          </span>
        </Reveal>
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
              lines={['From research', 'prototype to', 'production']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I’m an AI engineer working at the intersection of large language models, autonomous agentic workflows and scalable machine learning.
                Master’s from EPITA Paris; designing and operating production AI at Hubicus (Ipsos BVA), AXA Group Operations and 6D Technologies.
              </p>
              <p className="mt-4">Based in {site.location}, working in English, French and Malayalam.</p>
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

      {/* Capabilities */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="min-w-0">
            <Lines as="h2" className="font-display text-[34px] sm:text-[56px]" lines={['Capabilities.']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              The stack I actually work in, from serving to graphs.
            </Reveal>
          </div>
          <Capabilities />
        </div>
      </section>

      {/* Notebook */}
      <section id="writing" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="flex items-end justify-between gap-8">
          <Lines as="h2" className="font-display text-[44px] sm:text-[64px]" lines={['The notebook.']} />
          <Reveal className="hidden max-w-[280px] text-right text-[13.5px] leading-snug text-muted sm:block">
            Notes on LLMs, retrieval and what survives contact with production.
          </Reveal>
        </div>
        <ul className="mt-12 border-t border-line">
          {writing.map((note) => (
            <li key={note.title} className="border-b border-line">
              <a href={note.href} target="_blank" rel="noreferrer" className="group grid items-center gap-2 py-7 sm:grid-cols-[56px_1fr_auto] sm:gap-6">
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
        <Reveal className="mt-6">
          <a
            href={site.socials.find((s) => s.label === 'Medium')?.href}
            target="_blank"
            rel="noreferrer"
            className="link-draw inline-flex items-center gap-1.5 text-[14px] text-muted"
          >
            Read everything on Medium
            <ArrowUpRight className="size-3.5" />
          </a>
        </Reveal>
      </section>

      {/* Now */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="rounded-[32px] bg-fg px-6 py-14 text-bg sm:px-14 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-[12.5px] text-bg/60">{now.label}</p>
            <p className="font-display mt-5 text-balance text-[30px] leading-[1.1] sm:text-[44px]">{now.role}</p>
            <p className="mt-6 max-w-2xl text-pretty text-[16px] leading-relaxed text-bg/70">{now.body}</p>
            <p className="mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-bg/50">{site.availability}</p>
            <Magnetic className="mt-9">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-bg px-6 text-[14px] font-medium text-fg transition-colors hover:bg-bg/90"
              >
                Start a conversation
                <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  )
}
