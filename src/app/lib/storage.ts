// localStorage throws in some private modes; preferences are nice to keep, never
// a reason to break the page.
export function readPreference(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writePreference(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore: the preference simply does not persist.
  }
}
