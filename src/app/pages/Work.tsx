import { motion } from 'motion/react'
import { Link, Navigate, useParams } from 'react-router'

import { imageRatios } from '../../data/shared'
import { AutoImage } from '../components/AutoImage'
import { ArrowLeft, ArrowUpRight } from '../components/icons'
import { Lines, Reveal } from '../components/motion'
import { ease } from '../lib/ease'
import { useLocale } from '../lib/i18n'

export function Work() {
  const { content } = useLocale()
  const { projects, copy } = content
  const { slug } = useParams()
  const project = slug ? projects.find((p) => p.slug === slug) : undefined
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="page-shell pt-28 sm:pt-36">
      <Link to="/#work" className="inline-flex h-9 items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" /> {copy.work.allWork}
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Lines as="h1" className="font-display text-balance text-[clamp(34px,5.5vw,84px)]" lines={[project.title]} />
        <Reveal delay={0.2} className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-4">
          {project.summary}
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease }}
        className="mt-12 overflow-hidden rounded-[32px]"
        style={{ background: project.tint }}
      >
        <AutoImage src={project.cover} alt="" eager ratio={imageRatios.cover} />
      </motion.div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-[14px] lg:grid-cols-1">
            {[
              [copy.work.category, project.category],
              [copy.work.context, project.context],
              [copy.work.years, project.years],
              [copy.work.stack, project.stack.join(' · ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-muted">{label}</dt>
                <dd className="mt-1 text-fg">{value}</dd>
              </div>
            ))}
          </dl>
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-[14px] bg-fg px-6 text-[14px] font-medium text-bg transition-colors hover:bg-fg/90"
            >
              {copy.work.viewRepository}
              <ArrowUpRight className="size-4" />
            </a>
          ) : null}
        </Reveal>
        <div className="measure">
          {project.body.map((paragraph, i) => (
            <Reveal key={paragraph} delay={i * 0.05}>
              <p
                className={`text-pretty leading-relaxed text-fg/90 ${
                  i === 0 ? 'font-display text-[26px] leading-[1.2] sm:text-[34px]' : 'mt-6 text-[17px] text-muted'
                }`}
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.15} className="mt-10 border-t border-line pt-6">
            <p className="text-[13.5px] text-muted">
              {copy.work.wantWalkthrough}{' '}
              <Link to="/#contact" className="link-draw font-medium text-fg">
                {copy.work.askMe(project.title)}
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {project.details.map((detail, i) => (
          <Reveal key={detail} delay={i * 0.1}>
            <div className="overflow-hidden rounded-image" style={{ background: project.tint }}>
              <AutoImage src={detail} alt="" ratio={imageRatios.detail} />
            </div>
          </Reveal>
        ))}
      </div>

      <Link to={`/work/${next.slug}`} className="group mt-32 block border-t border-line pt-10">
        <p className="text-[14px] text-muted">{copy.work.nextProject}</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-balance text-[clamp(30px,4.6vw,68px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
            {next.title}
          </h2>
          <span className="hidden w-[260px] shrink-0 overflow-hidden rounded-[20px] sm:block" style={{ background: next.tint }}>
            <AutoImage src={next.cover} alt="" ratio={imageRatios.cover} />
          </span>
        </div>
      </Link>
    </article>
  )
}
