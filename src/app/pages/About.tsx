import { ArrowUpRight } from '../components/icons'
import { Lines, Parallax, Reveal } from '../components/motion'
import { useLocale } from '../lib/i18n'

export function About() {
  const { content } = useLocale()
  const { site, experience, education, stats, whoami, copy } = content

  return (
    <article className="page-shell pt-28 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={copy.about.titleLines} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal className="min-w-0 max-w-[560px]">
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
        </Reveal>
        <div className="min-w-0">
          <Reveal className="measure text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>{copy.about.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="measure mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="measure mt-16">
            <h2 className="text-[14px] text-muted">{copy.about.experience}</h2>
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

          <Reveal delay={0.15} className="measure mt-12">
            <h2 className="text-[14px] text-muted">{copy.common.education}</h2>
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

          <Reveal delay={0.2} className="measure mt-16 min-w-0">
            <h2 className="text-[14px] text-muted">{copy.about.whoami}</h2>
            <pre className="mt-4 max-w-full overflow-x-auto rounded-card border border-line bg-surface p-6 font-mono text-[13px] leading-7 sm:text-[14px]">
              <code>
                <span className="text-faint">const</span> anandhu = {'{'}
                {whoami.map((line) => (
                  <span key={line.key} className="block pl-4">
                    <span className="text-muted">{line.key}</span>
                    <span className="text-faint">: </span>
                    <span className="text-accent">{line.value}</span>,
                  </span>
                ))}
                {'}'}
              </code>
            </pre>
          </Reveal>

          <Reveal delay={0.25} className="measure mt-16 grid grid-cols-3 gap-4 sm:gap-6">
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
