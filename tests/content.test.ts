import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'

import { content as en } from '../src/data/en'

// The only copy assertion worth a test: the description crawlers read before
// React mounts must be the one the English bundle would set.
test('the static description matches the English metadata', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  expect(html).toContain(`content="${en.copy.meta.description}"`)
})
