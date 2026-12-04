import { useEffect, useState } from 'react'

/** The time in his city, in the page's language, refreshed every fifteen seconds. */
export function useLocalTime(timeZone: string, locale: string) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [timeZone, locale])
  return time
}
