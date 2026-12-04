// The first visit is dark, not the OS colour scheme. A saved choice always
// wins, so the light theme stays one click away. index.html repeats this rule
// before first paint; keep the two in sync.
export type StoredTheme = 'light' | 'dark'

export const defaultTheme: StoredTheme = 'dark'

/** A saved value may be stale or hand-edited; only light and dark pass. */
export function resolveTheme(saved: string | null | undefined): StoredTheme {
  return saved === 'light' || saved === 'dark' ? saved : defaultTheme
}
