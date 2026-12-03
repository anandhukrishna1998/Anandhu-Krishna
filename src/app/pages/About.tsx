import { ArrowUpRight } from 'lucide-react'

import { site, stats, trajectory, whoami } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['The short version.']} />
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
        </Reveal>
        <div className="min-w-0">
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>I’m a designer first. I learned to build because I didn’t want to hand my work to someone else and hope it survived the trip.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              Close to a decade designing products for other people. The engineering came later, out of impatience, and it stuck. Now I work front to
              back — the interface, the system beneath it, and the small decisions nobody notices until they are wrong.
            </p>
            <p>
              I care more about how a thing feels than what it’s built with. Most of what I make isn’t public — under agreement, unfinished, or better
              shown in person — so this site shows less than I’d like. Ask, and I’ll show you.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Trajectory</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {trajectory.map((entry) => (
                <li key={entry.title} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">{entry.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{entry.title}</span>
                    <span className="block text-[14.5px] text-muted">{entry.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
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
