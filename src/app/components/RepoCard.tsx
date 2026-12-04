import { imageRatios } from '../../data/shared'
import type { RepoProject } from '../../data/types'
import { useLocale } from '../lib/i18n'
import { AutoImage } from './AutoImage'
import { ArrowUpRight } from './icons'

export function RepoCard({ repo }: { repo: RepoProject }) {
  const { content, intlLocale } = useLocale()
  const { copy } = content
  const primary = repo.repository
  const updated = new Intl.DateTimeFormat(intlLocale, {
    month: 'short',
    year: 'numeric',
  }).format(new Date(repo.updated))

  const external = { target: '_blank', rel: 'noreferrer' } as const

  return (
    <article className="group flex min-w-0 flex-col">
      {/* The title below is the accessible link. The image is a visual shortcut
          for mouse users, so it is removed from duplicate keyboard/AT stops. */}
      <a
        href={primary}
        {...external}
        aria-hidden="true"
        tabIndex={-1}
        className="block overflow-hidden rounded-image"
        style={{ background: repo.tint }}
      >
        <AutoImage
          src={repo.cover}
          alt=""
          ratio={imageRatios.cover}
          className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
        />
      </a>

      <h3 className="font-display mt-4 text-[clamp(22px,2.2vw,30px)] leading-[1.05]">
        <a href={primary} {...external} className="link-draw inline-flex items-baseline gap-1.5">
          {repo.title}
          <ArrowUpRight className="size-4 shrink-0 -translate-y-px" aria-hidden />
        </a>
      </h3>

      <p className="measure mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">{repo.summary}</p>

      <ul className="mb-4 mt-4 flex flex-wrap gap-1.5">
        {repo.stack.map((item) => (
          <li key={item} className="rounded-full border border-line px-2.5 py-1 text-[11.5px] text-muted">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-3 text-[12.5px]">
        {repo.demo ? (
          <a
            href={repo.demo}
            {...external}
            className="link-draw inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
          >
            {copy.home.liveDemo}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        ) : null}
        <span className="ml-auto text-faint">
          {copy.home.updated} {updated}
        </span>
      </div>
    </article>
  )
}
