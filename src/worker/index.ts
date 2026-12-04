import { Hono } from 'hono'
import type { Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import { contactEmail, validationMessages } from '../data/contact'

type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
}

type Lang = 'en' | 'fr'

const messages = {
  en: {
    invalid: 'Send a JSON object.',
    notConnected: `The form is not connected yet. Email ${contactEmail} instead.`,
    failed: `Could not send the message. Email ${contactEmail} instead.`,
    notFound: 'Not found.',
    blocked: 'That request was blocked.',
    limited: 'Too many messages from this address. Try again in a few minutes.',
    subject: (name: string) => `New enquiry from ${name}`,
  },
  fr: {
    invalid: 'Envoyez un objet JSON.',
    notConnected: `Le formulaire n’est pas encore connecté. Écrivez plutôt à ${contactEmail}.`,
    failed: `Impossible d’envoyer le message. Écrivez plutôt à ${contactEmail}.`,
    notFound: 'Introuvable.',
    blocked: 'Cette demande a été bloquée.',
    limited: 'Trop de messages depuis cette adresse. Réessayez dans quelques minutes.',
    subject: (name: string) => `Nouvelle demande — ${name}`,
  },
} as const

/** Body parsers cannot see the JSON yet, so a 413 follows Accept-Language. */
function language(header: string | undefined, bodyLang?: unknown): Lang {
  if (bodyLang === 'fr' || bodyLang === 'en') return bodyLang
  return header?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

/**
 * Headers that are safe on every response: they frame and sniff nothing, and
 * the CSP directives here do not touch scripts or styles, so Vite's dev client
 * keeps working while framing, plugins, base URLs and form posts stay locked
 * to this origin.
 */
const securityHeaders = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
  'content-security-policy': "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
} as const

/**
 * A browser tells the server where a request came from. Another site must not
 * be able to post to the contact form on a visitor's behalf, so anything the
 * browser marks cross-site — or that carries a foreign Origin — is refused
 * before the body is read. Non-browser callers send neither header.
 */
function crossSite(c: Context<{ Bindings: Env }>): boolean {
  if (c.req.header('sec-fetch-site') === 'cross-site') return true
  const origin = c.req.header('origin')
  if (!origin) return false
  try {
    return new URL(origin).host !== new URL(c.req.url).host
  } catch {
    return true
  }
}

// A first line against a script that has found the endpoint: six messages per
// address per ten minutes. It lives in the isolate, so a second isolate has its
// own count — enough to stop a naive flood without a database on a portfolio.
const rateWindowMs = 10 * 60 * 1000
const rateLimit = 6
const recentHits = new Map<string, number[]>()

function overRateLimit(ip: string): boolean {
  const now = Date.now()
  const hits = (recentHits.get(ip) ?? []).filter((time) => now - time < rateWindowMs)
  if (hits.length >= rateLimit) {
    recentHits.set(ip, hits)
    return true
  }
  hits.push(now)
  // One isolate sees many addresses; evict the oldest rather than clearing
  // every count, which a distributed flood would otherwise reset for free.
  if (!recentHits.has(ip) && recentHits.size >= 5000) {
    const oldest = recentHits.keys().next().value
    if (oldest !== undefined) recentHits.delete(oldest)
  }
  recentHits.set(ip, hits)
  return false
}

const app = new Hono<{ Bindings: Env }>()

app.use('*', async (c, next) => {
  await next()
  for (const [name, value] of Object.entries(securityHeaders)) c.header(name, value)
})

app.use('/api/*', async (c, next) => {
  await next()
  // Answers are per-request and must never be served from a cache.
  c.header('cache-control', 'no-store')
})

// Vite puts a content hash in every asset name, so a year of immutable caching
// can never serve stale code. The fonts keep stable names, so they get a week
// rather than a year.
app.use('/assets/*', async (c, next) => {
  await next()
  c.header('cache-control', 'public, max-age=31536000, immutable')
})

app.use('/fonts/*', async (c, next) => {
  await next()
  c.header('cache-control', 'public, max-age=604800')
})

// Stable image names, changed rarely: the portrait and the loading plate do not
// need revalidating on every visit.
app.use('/images/*', async (c, next) => {
  await next()
  c.header('cache-control', 'public, max-age=604800')
})

app.use(
  '/api/*',
  bodyLimit({
    maxSize: 16 * 1024,
    onError: (c) =>
      c.json({ error: validationMessages[language(c.req.header('accept-language'))].tooLarge }, 413),
  }),
)

app.get('/api/health', (c) => c.json({ ok: true }))

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Contact form. The message is forwarded to the inbox through Resend's HTTP
// API: set RESEND_API_KEY in .dev.vars locally and as a Worker secret when
// deployed (CONTACT_TO and CONTACT_FROM are optional). Without a key the form
// says it is not connected instead of pretending the message was sent. Error
// messages follow the page language (`lang` in the body, else Accept-Language).
app.post('/api/contact', async (c) => {
  // Errors before the body is read can only follow the header.
  const headerText = messages[language(c.req.header('accept-language'))]

  if (crossSite(c)) return c.json({ error: headerText.blocked }, 403)

  const body = await c.req.json<Record<string, unknown>>().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return c.json({ error: headerText.invalid }, 400)
  }

  // Once it is read, the page's own language wins; it may differ from the header.
  const pageLang = language(c.req.header('accept-language'), body.lang)
  const text = messages[pageLang]
  const { name, email, message } = body
  const validation = validationMessages[pageLang]
  if (typeof name !== 'string' || !name.trim() || name.length > 80) return c.json({ error: validation.name }, 400)
  if (typeof email !== 'string' || email.length > 254 || !emailPattern.test(email)) {
    return c.json({ error: validation.email }, 400)
  }
  if (typeof message !== 'string' || !message.trim() || message.length > 2000) {
    return c.json({ error: validation.message }, 400)
  }

  const key = c.env.RESEND_API_KEY
  if (!key) return c.json({ error: text.notConnected }, 503)

  // Only a message that could actually be sent spends the allowance, so a
  // typo or a missing key never locks an address out.
  const ip = c.req.header('cf-connecting-ip')
  if (ip && overRateLimit(ip)) return c.json({ error: text.limited }, 429)

  // A name is a name, not a header: newlines are stripped so the subject line
  // cannot be split into a second header.
  const sender = name.trim().replace(/[\r\n]+/g, ' ')
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: c.env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>',
      to: [c.env.CONTACT_TO ?? contactEmail],
      reply_to: email,
      subject: text.subject(sender),
      text: `${sender} <${email}>\n\n${message.trim()}\n`,
    }),
  }).catch(() => null)

  if (!response?.ok) {
    console.error(
      'contact: email API failed',
      response?.status,
      response ? await response.text().catch(() => '') : 'network error',
    )
    return c.json({ error: text.failed }, 502)
  }

  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: messages[language(c.req.header('accept-language'))].notFound }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
