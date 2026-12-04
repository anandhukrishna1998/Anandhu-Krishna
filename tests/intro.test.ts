import { expect, test } from 'bun:test'

import {
  defaultIntro,
  defaultIntroName,
  introNames,
  intros,
  parseIntro,
  parseIntroName,
} from '../src/app/lib/intro'

test('the loading page starts on the type-led exit', () => {
  expect(defaultIntro).toBe('type')
  for (const missing of [null, undefined, '', 'fade', 'Type']) {
    expect(parseIntro(missing)).toBe(defaultIntro)
  }
  for (const id of intros) {
    expect(parseIntro(id)).toBe(id)
  }
})

test('the name starts centred behind the pair', () => {
  expect(defaultIntroName).toBe('held')
  for (const missing of [null, undefined, '', 'behind', 'Held']) {
    expect(parseIntroName(missing)).toBe(defaultIntroName)
  }
  for (const id of introNames) {
    expect(parseIntroName(id)).toBe(id)
  }
})
