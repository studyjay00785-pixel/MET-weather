import type { WeatherAlert, AlertLevel } from '../types/weather'

const FEED_URL = 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-belgium'

// MeteoAlarm uses a CORS-restricted RSS feed — must be proxied in production.
// In dev, use the Vite proxy defined in vite.config.ts (/api/meteoalarm → feed URL).
const PROXY_URL = '/api/meteoalarm'

function parseAlertLevel(text: string): AlertLevel {
  const lower = text.toLowerCase()
  if (lower.includes('red')) return 'red'
  if (lower.includes('orange')) return 'orange'
  if (lower.includes('yellow')) return 'yellow'
  return 'green'
}

function parseEntry(entry: Element): WeatherAlert {
  const get = (tag: string) => entry.querySelector(tag)?.textContent?.trim() ?? ''
  const title = get('title')

  return {
    id: get('id'),
    title,
    summary: get('summary'),
    published: get('published'),
    updated: get('updated'),
    level: parseAlertLevel(title),
    region: get('cap\\:areaDesc') || get('areaDesc') || 'Belgium',
    phenomenon: get('cap\\:event') || get('event') || '',
  }
}

export async function fetchWarnings(): Promise<WeatherAlert[]> {
  const res = await fetch(PROXY_URL)
  if (!res.ok) throw new Error(`MeteoAlarm error: ${res.status}`)

  const xml = await res.text()
  const parser = new DOMParser()
  const doc = parser.parseFromString(xml, 'application/xml')
  const entries = Array.from(doc.querySelectorAll('entry'))
  return entries.map(parseEntry)
}

export { FEED_URL }
