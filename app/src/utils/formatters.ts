export function formatTemp(c: number): string {
  return `${Math.round(c)}°`
}

export function formatTime(iso: string, locale = 'en-BE'): string {
  return new Date(iso).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
}

export function formatDay(iso: string, locale = 'en-BE'): string {
  return new Date(iso).toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' })
}

export function formatHour(iso: string, locale = 'en-BE'): string {
  return new Date(iso).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
}

export function formatWind(kmh: number): string {
  return `${Math.round(kmh)} km/h`
}
