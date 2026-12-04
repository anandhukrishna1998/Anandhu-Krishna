import { expect, test } from 'bun:test'
import { existsSync, readdirSync } from 'node:fs'
import { basename, join } from 'node:path'

import { content as en } from '../src/data/en'
import { content as fr } from '../src/data/fr'

test('the open-source tier has six unique, real, locally illustrated projects', () => {
  const projects = en.openSource
  expect(projects).toHaveLength(6)
  expect(new Set(projects.map((repo) => repo.slug)).size).toBe(6)

  for (const repo of projects) {
    expect(repo.title.trim()).not.toBe('')
    expect(repo.summary.trim().length).toBeGreaterThan(20)
    expect(repo.repository).toMatch(/^https:\/\/github\.com\/anandhukrishna1998\//)
    expect(repo.cover).toMatch(/^\/images\/repos\/[a-z0-9-]+\.jpg$/)
    expect(repo.cover).not.toContain('-alt')
    expect(existsSync(join(process.cwd(), 'public', repo.cover))).toBe(true)
    expect(repo.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(repo.stack.length).toBeGreaterThan(0)
    if (repo.demo) expect(repo.demo).toMatch(/^https:\/\//)
  }

  expect(new Set(projects.map((repo) => repo.cover)).size).toBe(6)
  expect(
    readdirSync(join(process.cwd(), 'public/images/repos'))
      .filter((file) => file.endsWith('.jpg'))
      .sort(),
  ).toEqual(projects.map((repo) => basename(repo.cover)).sort())
})

test('the French open-source tier has the same projects and localized prose', () => {
  const english = en.openSource
  const french = fr.openSource

  expect(french.map((repo) => repo.slug)).toEqual(english.map((repo) => repo.slug))
  expect(french.map((repo) => repo.repository)).toEqual(english.map((repo) => repo.repository))
  for (const repo of french) {
    expect(repo.summary.trim().length).toBeGreaterThan(20)
    expect(repo.summary).not.toBe(english.find((item) => item.slug === repo.slug)?.summary)
  }
})
