import type { RainViewerResponse, RadarFrame } from '../types/weather'

const MANIFEST_URL = 'https://api.rainviewer.com/public/weather-maps.json'

let cache: { data: RainViewerResponse; fetchedAt: number } | null = null
const CACHE_TTL_MS = 5 * 60 * 1000 // 5 minutes — frames expire quickly

export async function fetchRadarManifest(): Promise<RainViewerResponse> {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return cache.data
  }

  const res = await fetch(MANIFEST_URL)
  if (!res.ok) throw new Error(`RainViewer error: ${res.status}`)
  const data = await res.json() as RainViewerResponse
  cache = { data, fetchedAt: Date.now() }
  return data
}

export function buildTileUrl(
  host: string,
  frame: RadarFrame,
  z: number,
  x: number,
  y: number,
  size = 512,
  color = 2,
): string {
  return `${host}${frame.path}/${size}/${z}/${x}/${y}/${color}/1_1.png`
}

export function getLatestFrame(manifest: RainViewerResponse): RadarFrame | null {
  const past = manifest.radar.past
  return past.length > 0 ? past[past.length - 1] : null
}
