import { expect, test } from 'bun:test'

import {
  defaultThemeTransition,
  parseThemeTransition,
  themeTransitions,
} from '../src/app/lib/themeTransition'

test('every theme transition survives a saved preference round trip', () => {
  for (const id of themeTransitions) expect(parseThemeTransition(id)).toBe(id)
})

test('unknown or missing transition preferences fall back to the diagonal push', () => {
  expect(defaultThemeTransition).toBe('slide')
  for (const value of [null, undefined, '', 'fade', 'CIRCLE', ' circle']) {
    expect(parseThemeTransition(value)).toBe(defaultThemeTransition)
  }
})
