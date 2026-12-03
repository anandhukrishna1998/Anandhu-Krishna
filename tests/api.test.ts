import { expect, test } from 'bun:test'
import app from '../src/worker/index'

const routes = ['/api/contact']
const url = (route: string) => `https://example.test${route}`
const post = (body: string) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body })
const env = { ASSETS: {} as Fetcher }
const valid = JSON.stringify({ name: 'Anandhu', email: 'you@example.com', message: 'Hello from the form' })

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const route of routes) {
    for (const body of ['null', '[]', '{}', '{', '{"email": {}}']) {
      const response = await app.request(url(route), post(body))
      expect(response.status).toBeGreaterThanOrEqual(400)
      expect(response.status).toBeLessThan(500)
      expect((await response.json()).error).toBeString()
    }
  }
})

test('oversized requests and unknown API routes never fall through to HTML', async () => {
  const oversized = await app.request(url(routes[0]), { method: 'POST', body: 'x'.repeat(20_000) })
  expect(oversized.status).toBe(413)
  const missing = await app.request('https://example.test/api/missing')
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()
})

test('without an email key the form says it is not connected instead of pretending', async () => {
  const response = await app.request(url(routes[0]), post(valid), env)
  expect(response.status).toBe(503)
  expect((await response.json()).error).toContain('ak@anandhukrishna.com')
})

test('a configured form forwards the message to the inbox through the email API', async () => {
  const sent: Array<{ url: string; body: string }> = []
  const original = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ url: String(input), body: String(init?.body ?? '') })
    return new Response(JSON.stringify({ id: 'test' }), { status: 200, headers: { 'content-type': 'application/json' } })
  }) as typeof fetch

  try {
    const response = await app.request(url(routes[0]), post(valid), { ...env, RESEND_API_KEY: 'test-key' })
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })

    expect(sent).toHaveLength(1)
    expect(sent[0].url).toBe('https://api.resend.com/emails')
    const payload = JSON.parse(sent[0].body) as { to: string[]; reply_to: string; text: string }
    expect(payload.to).toEqual(['ak@anandhukrishna.com'])
    expect(payload.reply_to).toBe('you@example.com')
    expect(payload.text).toContain('Hello from the form')
  } finally {
    globalThis.fetch = original
  }
})

test('a failing email API is reported as a failure, not a success', async () => {
  const original = globalThis.fetch
  globalThis.fetch = (async () => new Response('nope', { status: 500 })) as typeof fetch

  try {
    const response = await app.request(url(routes[0]), post(valid), { ...env, RESEND_API_KEY: 'test-key' })
    expect(response.status).toBe(502)
    expect((await response.json()).error).toBeString()
  } finally {
    globalThis.fetch = original
  }
})
