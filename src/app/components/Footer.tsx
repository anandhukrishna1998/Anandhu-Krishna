import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { useLocale } from '../lib/i18n'
import { useLocalTime } from '../lib/useLocalTime'
import { Lines, Reveal } from './motion'

export function Footer() {
  const { content, intlLocale } = useLocale()
  const { site, copy } = content
  const time = useLocalTime(site.timezone, intlLocale)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  // Keep the language the server answered in, so a language switch cannot leave
  // an error in the other language sitting under the form.
  const [error, setError] = useState<{ message: string; locale: string } | null>(null)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      setError(null)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, lang: intlLocale.startsWith('fr') ? 'fr' : 'en' }),
      })
      // A static host answers a missing route with index.html, which is a 200
      // that has no `ok`: only the API's own success may show the thank-you.
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!response.ok || body.ok !== true) throw new Error(body.error ?? copy.footer.error)
      setState('done')
    } catch (cause) {
      setState('error')
      setError({ message: cause instanceof Error ? cause.message : copy.footer.error, locale: intlLocale })
    }
  }

  const field =
    'h-14 w-full rounded-control border border-line-strong bg-transparent px-5 text-[15px] placeholder:text-faint transition-colors focus:border-fg focus:outline-none'

  return (
    <footer id="contact" className="mt-32 border-t border-line sm:mt-44">
      <div className="page-shell py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div className="min-w-0">
            <Lines
              as="h2"
              className="font-display text-[clamp(44px,7.5vw,112px)]"
              lines={[
                copy.footer.headingLines[0],
                <>
                  {copy.footer.headingLines[1]} <span className="text-accent">{copy.footer.headingAccent}</span>
                </>,
              ]}
            />
          </div>

          <Reveal delay={0.15} className="min-w-0">
            {state === 'done' ? (
              <div role="status" aria-live="polite" className="flex h-full min-h-[320px] flex-col justify-center rounded-card bg-surface-2/60 p-8">
                <p className="font-display text-[36px]">{copy.footer.thankYou}</p>
                <p className="mt-2 text-[15px] text-muted">{copy.footer.sent(site.email)}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    aria-label={copy.footer.name}
                    placeholder={copy.footer.name}
                    className={field}
                    value={form.name}
                    onInvalid={(e) => e.currentTarget.setCustomValidity(copy.footer.invalidName)}
                    onInput={(e) => e.currentTarget.setCustomValidity('')}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    aria-label={copy.footer.email}
                    placeholder={copy.footer.email}
                    className={field}
                    value={form.email}
                    onInvalid={(e) => e.currentTarget.setCustomValidity(copy.footer.invalidEmail)}
                    onInput={(e) => e.currentTarget.setCustomValidity('')}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <textarea
                  required
                  name="message"
                  aria-label={copy.footer.message}
                  placeholder={copy.footer.messagePlaceholder}
                  className={`${field} h-auto min-h-[140px] resize-none py-4`}
                  value={form.message}
                  onInvalid={(e) => e.currentTarget.setCustomValidity(copy.footer.invalidMessage)}
                  onInput={(e) => e.currentTarget.setCustomValidity('')}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="h-14 rounded-control border border-fg text-[15px] font-medium transition-colors hover:bg-fg hover:text-bg disabled:opacity-50"
                >
                  {state === 'sending' ? copy.footer.sending : copy.footer.send}
                </button>
                <p className="text-[13px] text-faint">{copy.footer.noTracking}</p>
                {state === 'error' && (
                  <p role="status" aria-live="polite" className="text-[13px] text-accent">
                    {error?.locale === intlLocale ? error.message : copy.footer.error}
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/open-source" className="link-draw text-muted transition-colors hover:text-fg">
                {copy.home.openSourceLink}
              </Link>
            </li>
          </ul>
          <p className="text-faint sm:text-center">
            {site.location} · {time}
          </p>
          <p className="text-faint sm:text-right">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
