import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'

import { defaultTheme, resolveTheme } from '../src/app/lib/themeDefault'

test('the first visit is dark and a saved choice wins', () => {
  expect(defaultTheme).toBe('dark')
  for (const missing of [null, undefined, '', 'system', 'DARK', ' dark']) {
    expect(resolveTheme(missing)).toBe('dark')
  }
  expect(resolveTheme('light')).toBe('light')
  expect(resolveTheme('dark')).toBe('dark')
})

test('the page starts dark before the script runs and ignores the OS preference', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  expect(html).toContain('<html lang="en" data-theme="dark">')
  expect(html).toContain('<meta name="color-scheme" content="dark" />')
  expect(html).toContain('<meta name="theme-color" content="#121110" />')
  expect(html).not.toContain('prefers-color-scheme: dark')
})
