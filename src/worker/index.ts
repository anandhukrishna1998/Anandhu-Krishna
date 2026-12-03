import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Contact form. The message is forwarded to the inbox through Resend's HTTP
// API: set RESEND_API_KEY in .dev.vars locally and in Sites → Secrets when
// deployed (CONTACT_TO and CONTACT_FROM are optional). Without a key the form
// says it is not connected instead of pretending the message was sent.
app.post('/api/contact', async (c) => {
  const body = await c.req.json<Record<string, unknown>>().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body)) return c.json({ error: 'Send a JSON object.' }, 400)

  const { name, email, message } = body
  if (typeof name !== 'string' || !name.trim() || name.length > 80) return c.json({ error: 'Add your name.' }, 400)
  if (typeof email !== 'string' || !emailPattern.test(email)) return c.json({ error: 'Enter a valid email address.' }, 400)
  if (typeof message !== 'string' || !message.trim() || message.length > 2000) {
    return c.json({ error: 'Write a few words about the project.' }, 400)
  }

  const key = c.env.RESEND_API_KEY
  if (!key) return c.json({ error: 'The form is not connected yet. Email anandhukrishna091@gmail.com instead.' }, 503)

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: c.env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>',
      to: [c.env.CONTACT_TO ?? 'anandhukrishna091@gmail.com'],
      reply_to: email,
      subject: `New enquiry from ${name.trim()}`,
      text: `${name.trim()} <${email}>\n\n${message.trim()}\n`,
    }),
  }).catch(() => null)

  if (!response?.ok) {
    console.error(
      'contact: email API failed',
      response?.status,
      response ? await response.text().catch(() => '') : 'network error',
    )
    return c.json({ error: 'Could not send the message. Email anandhukrishna091@gmail.com instead.' }, 502)
  }

  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
