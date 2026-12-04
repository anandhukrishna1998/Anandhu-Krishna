import { expect, test } from 'bun:test'
import app from '../src/worker/index'

const contact = 'https://example.test/api/contact'
const post = (body: string) => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body })
const env = { ASSETS: {} as Fetcher }
const valid = JSON.stringify({ name: 'Anandhu', email: 'you@example.com', message: 'Hello from the form' })

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const body of ['null', '[]', '{}', '{', '{"email": {}}']) {
    const response = await app.request(contact, post(body))
    expect(response.status).toBeGreaterThanOrEqual(400)
    expect(response.status).toBeLessThan(500)
    expect((await response.json()).error).toBeString()
  }
})

test('oversized requests and unknown API routes never fall through to HTML', async () => {
  const oversized = await app.request(contact, { method: 'POST', body: 'x'.repeat(20_000) })
  expect(oversized.status).toBe(413)

  const missing = await app.request('https://example.test/api/missing')
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()
})

test('without an email key the form says it is not connected instead of pretending', async () => {
  const response = await app.request(contact, post(valid), env)
  expect(response.status).toBe(503)
  expect((await response.json()).error).toContain('anandhukrishna091@gmail.com')
})

test('a configured form forwards the message to the inbox through the email API', async () => {
  const sent: Array<{ url: string; body: string }> = []
  const original = globalThis.fetch
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ url: String(input), body: String(init?.body ?? '') })
    return new Response(JSON.stringify({ id: 'test' }), { status: 200, headers: { 'content-type': 'application/json' } })
  }) as typeof fetch

  try {
    const response = await app.request(contact, post(valid), { ...env, RESEND_API_KEY: 'test-key' })
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })

    expect(sent).toHaveLength(1)
    expect(sent[0].url).toBe('https://api.resend.com/emails')
    const payload = JSON.parse(sent[0].body) as { to: string[]; reply_to: string; text: string }
    expect(payload.to).toEqual(['anandhukrishna091@gmail.com'])
    expect(payload.reply_to).toBe('you@example.com')
    expect(payload.text).toContain('Hello from the form')
  } finally {
    globalThis.fetch = original
  }
})

test('the contact endpoint answers validation errors and subjects in French', async () => {
  const invalid = await app.request(contact, post(JSON.stringify({ name: '', email: 'you@example.com', message: 'Bonjour', lang: 'fr' })))
  expect(invalid.status).toBe(400)
  expect((await invalid.json()).error).toBe('Ajoutez votre nom.')

  const original = globalThis.fetch
  const sent: Array<{ body: string }> = []
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ body: String(init?.body ?? '') })
    return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } })
  }) as typeof fetch

  try {
    const response = await app.request(contact, post(JSON.stringify({ name: 'Anandhu', email: 'you@example.com', message: 'Bonjour', lang: 'fr' })), {
      ...env,
      RESEND_API_KEY: 'test-key',
    })
    expect(response.status).toBe(200)
    expect(JSON.parse(sent[0].body).subject).toBe('Nouvelle demande — Anandhu')
  } finally {
    globalThis.fetch = original
  }
})

test('an oversized French request follows Accept-Language', async () => {
  const response = await app.request(contact, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept-Language': 'fr-FR' },
    body: 'x'.repeat(20_000),
  })
  expect(response.status).toBe(413)
  expect((await response.json()).error).toBe('La demande est trop volumineuse.')
})

test('a failing email API is reported as a failure, not a success', async () => {
  const original = globalThis.fetch
  globalThis.fetch = (async () => new Response('nope', { status: 500 })) as typeof fetch

  try {
    const response = await app.request(contact, post(valid), { ...env, RESEND_API_KEY: 'test-key' })
    expect(response.status).toBe(502)
    expect((await response.json()).error).toBeString()
  } finally {
    globalThis.fetch = original
  }
})

test('a browser request from another site cannot send mail through the form', async () => {
  const crossSite = await app.request(
    contact,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Sec-Fetch-Site': 'cross-site' },
      body: valid,
    },
    env,
  )
  expect(crossSite.status).toBe(403)

  const foreignOrigin = await app.request(
    contact,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' },
      body: valid,
    },
    env,
  )
  expect(foreignOrigin.status).toBe(403)

  // The site's own page is not caught by the guard: it reaches the missing key.
  const own = await app.request(
    contact,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://example.test' },
      body: valid,
    },
    env,
  )
  expect(own.status).toBe(503)
})

test('a name cannot inject a second mail header', async () => {
  const original = globalThis.fetch
  let payload: { subject?: string } = {}
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    payload = JSON.parse(String(init?.body ?? '{}')) as { subject?: string }
    return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } })
  }) as typeof fetch

  try {
    const response = await app.request(
      contact,
      post(JSON.stringify({ name: 'Eve\r\nBcc: leak@example.com', email: 'you@example.com', message: 'Hello' })),
      { ...env, RESEND_API_KEY: 'test-key' },
    )
    expect(response.status).toBe(200)
    expect(payload.subject).toBeString()
    expect(payload.subject).not.toMatch(/[\r\n]/)
    expect(payload.subject).toContain('Eve Bcc: leak@example.com')
  } finally {
    globalThis.fetch = original
  }
})

test('security headers and a no-store API answer are set on every response', async () => {
  const health = await app.request('https://example.test/api/health')
  expect(health.status).toBe(200)
  expect(health.headers.get('x-content-type-options')).toBe('nosniff')
  expect(health.headers.get('x-frame-options')).toBe('DENY')
  expect(health.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
  expect(health.headers.get('permissions-policy')).toContain('camera=()')
  expect(health.headers.get('content-security-policy')).toContain("frame-ancestors 'none'")
  expect(health.headers.get('cache-control')).toBe('no-store')
})

test('one address is cut off before it can send a seventh message', async () => {
  const original = globalThis.fetch
  let sent = 0
  globalThis.fetch = (async () => {
    sent += 1
    return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } })
  }) as typeof fetch

  try {
    const headers = { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.9' }
    const statuses: number[] = []
    for (let index = 0; index < 7; index += 1) {
      const response = await app.request(contact, { method: 'POST', headers, body: valid }, { ...env, RESEND_API_KEY: 'test-key' })
      statuses.push(response.status)
    }
    expect(statuses.slice(0, 6)).toEqual(Array(6).fill(200))
    expect(statuses[6]).toBe(429)
    // The seventh request never reached the email API.
    expect(sent).toBe(6)
  } finally {
    globalThis.fetch = original
  }
})

test('hashed assets and stable-name fonts and images are cached for repeat visits', async () => {
  const assets = {
    ASSETS: {
      fetch: async () =>
        new Response('body', {
          headers: { 'content-type': 'text/css', 'cache-control': 'public, max-age=0, must-revalidate' },
        }),
    } as unknown as Fetcher,
  }

  const hashed = await app.request('https://example.test/assets/index-abc123.css', {}, assets)
  expect(hashed.headers.get('cache-control')).toBe('public, max-age=31536000, immutable')

  const font = await app.request('https://example.test/fonts/inter-latin-wght.woff2', {}, assets)
  expect(font.headers.get('cache-control')).toBe('public, max-age=604800')

  const image = await app.request('https://example.test/images/portrait.jpg', {}, assets)
  expect(image.headers.get('cache-control')).toBe('public, max-age=604800')
})

test('a rejected submission does not spend the address allowance', async () => {
  const original = globalThis.fetch
  globalThis.fetch = (async () => new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } })) as typeof fetch

  try {
    const headers = { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.10' }
    for (let index = 0; index < 8; index += 1) {
      const rejected = await app.request(contact, { method: 'POST', headers, body: '{}' }, env)
      expect(rejected.status).toBe(400)
    }
    const accepted = await app.request(contact, { method: 'POST', headers, body: valid }, { ...env, RESEND_API_KEY: 'test-key' })
    expect(accepted.status).toBe(200)
  } finally {
    globalThis.fetch = original
  }
})
