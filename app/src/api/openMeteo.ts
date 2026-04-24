import type { ForecastResponse } from '../types/weather'

const BASE = 'https://api.open-meteo.com/v1/forecast'

export async function fetchForecast(lat: number, lon: number): Promise<ForecastResponse> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'wind_speed_10m',
      'wind_direction_10m',
      'weather_code',
      'precipitation',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'windspeed_10m',
      'wind_direction_10m',
      'weather_code',
    ].join(','),
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'sunrise',
      'sunset',
      'weather_code',
    ].join(','),
    timezone: 'Europe/Brussels',
    forecast_days: '7',
  })

  const res = await fetch(`${BASE}?${params}`)
  if (!res.ok) throw new Error(`Open-Meteo error: ${res.status}`)
  return res.json() as Promise<ForecastResponse>
}

export async function fetchHistorical(
  lat: number,
  lon: number,
  startDate: string,
  endDate: string,
): Promise<ForecastResponse> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    start_date: startDate,
    end_date: endDate,
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'weather_code',
    ].join(','),
    timezone: 'Europe/Brussels',
  })

  const res = await fetch(`https://archive-api.open-meteo.com/v1/archive?${params}`)
  if (!res.ok) throw new Error(`Open-Meteo archive error: ${res.status}`)
  return res.json() as Promise<ForecastResponse>
}
