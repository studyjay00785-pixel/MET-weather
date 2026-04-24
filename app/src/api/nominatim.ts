import type { NominatimResult, Location } from '../types/weather'

const BASE = 'https://nominatim.openstreetmap.org'
const HEADERS = { 'User-Agent': 'MET-weather-app/1.0' }

export async function searchCity(query: string): Promise<NominatimResult[]> {
  const params = new URLSearchParams({
    q: query,
    format: 'json',
    limit: '5',
    countrycodes: 'be',
    addressdetails: '1',
  })

  const res = await fetch(`${BASE}/search?${params}`, { headers: HEADERS })
  if (!res.ok) throw new Error(`Nominatim error: ${res.status}`)
  return res.json() as Promise<NominatimResult[]>
}

export async function reverseGeocode(lat: number, lon: number): Promise<Location> {
  const params = new URLSearchParams({
    lat: lat.toString(),
    lon: lon.toString(),
    format: 'json',
    addressdetails: '1',
  })

  const res = await fetch(`${BASE}/reverse?${params}`, { headers: HEADERS })
  if (!res.ok) throw new Error(`Nominatim reverse error: ${res.status}`)
  const data = await res.json() as NominatimResult & { display_name: string }

  const name =
    data.address?.city ?? data.address?.town ?? data.address?.village ?? data.display_name

  return {
    lat,
    lon,
    name,
    displayName: data.display_name,
  }
}

export function nominatimToLocation(result: NominatimResult): Location {
  const name =
    result.address?.city ?? result.address?.town ?? result.address?.village ?? result.name
  return {
    lat: parseFloat(result.lat),
    lon: parseFloat(result.lon),
    name,
    displayName: result.display_name,
  }
}
