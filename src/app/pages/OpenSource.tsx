import { Link } from 'react-router'

import { RepoCard } from '../components/RepoCard'
import { ArrowLeft } from '../components/icons'
import { Lines, Reveal } from '../components/motion'
import { useLocale } from '../lib/i18n'

export function OpenSource() {
  const { content } = useLocale()
  const { openSource, copy } = content

  return (
    <section className="page-shell pt-28 sm:pt-36">
      <Reveal>
        <Link
          to="/#open-source"
          className="link-draw inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3.5" aria-hidden /> {copy.common.back}
        </Link>
      </Reveal>

      <div className="mt-10 border-b border-line pb-6">
        <Lines as="h1" className="font-display text-[44px] sm:text-[64px]" lines={[copy.home.openSource]} />
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl text-pretty text-[15px] leading-relaxed text-muted">
            <p>{copy.home.openSourcePageIntro}</p>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0 text-[13px] tabular-nums text-faint">
            {copy.home.openSourceCount(openSource.length)}
          </Reveal>
        </div>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
        {openSource.map((repo) => (
          <RepoCard key={repo.slug} repo={repo} />
        ))}
      </div>
    </section>
  )
}
