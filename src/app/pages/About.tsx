import { ArrowUpRight } from 'lucide-react'

import { education, experience, site, stats, whoami } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Curating knowledge.', 'Zero syntax errors.']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal className="min-w-0">
          <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.cv}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-[13px] border border-line-strong px-5 text-[14px] font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            Full CV (PDF)
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
        <div className="min-w-0">
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              I’m an AI engineer working at the intersection of large language models, autonomous agentic workflows and scalable machine learning —
              turning research prototypes into high-performance, enterprise-grade production.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I did my Master’s at EPITA Paris in Computer Science (Data Science & Analysis), and since then I have designed and operated production AI
              systems at Hubicus (Ipsos BVA), AXA Group Operations and 6D Technologies — from sovereign inference engines to knowledge graphs and
              churn models.
            </p>
            <p>
              I’m based in {site.location}, and I work in English, French and Malayalam. Most of what I build lives inside products rather than on a
              demo page, so the projects here are a selection rather than everything I’ve built.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((role) => (
                <li key={`${role.company}-${role.period}`} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <span className="text-[16px] font-medium">{role.title}</span>
                    <span className="text-[13px] tabular-nums text-faint">{role.period}</span>
                  </div>
                  <p className="mt-1 text-[14.5px] text-muted">
                    {role.company} · {role.location}
                  </p>
                  <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-4 text-[14.5px] leading-relaxed text-muted">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <h2 className="text-[14px] text-muted">Education</h2>
            <div className="mt-4 border-y border-line py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span className="text-[16px] font-medium">{education.degree}</span>
                <span className="text-[13px] tabular-nums text-faint">{education.period}</span>
              </div>
              <p className="mt-1 text-[14.5px] text-muted">
                {education.school} · {education.location}
              </p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{education.detail}</p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 min-w-0">
            <h2 className="text-[14px] text-muted">whoami</h2>
            <pre className="mt-4 max-w-full overflow-x-auto rounded-card border border-line bg-surface p-6 font-mono text-[13px] leading-7 sm:text-[14px]">
              <code>
                <span className="text-faint">const</span> anandhu = {'{'}
                {'\n'}
                {whoami.map((line) => (
                  <span key={line.key} className="block pl-4">
                    <span className="text-muted">{line.key}</span>
                    <span className="text-faint">: </span>
                    <span className="text-accent">{line.value}</span>,
                    {line.note && <span className="text-faint"> {line.note}</span>}
                  </span>
                ))}
                {'}'}
              </code>
            </pre>
          </Reveal>

          <Reveal delay={0.25} className="mt-16 grid grid-cols-3 gap-4 sm:gap-6">
            {stats.map(([value, label]) => (
              <div key={label} className="min-w-0">
                <p className="font-display text-[clamp(28px,9vw,72px)] leading-none tabular-nums">{value}</p>
                <p className="mt-2 text-[14px] text-muted">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </article>
  )
}
