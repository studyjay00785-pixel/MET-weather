// Open-Meteo response types

export interface CurrentWeather {
  time: string
  temperature_2m: number
  relative_humidity_2m: number
  wind_speed_10m: number
  wind_direction_10m: number
  weather_code: number
  precipitation: number
}

export interface HourlyWeather {
  time: string[]
  temperature_2m: number[]
  precipitation_probability: number[]
  windspeed_10m: number[]
  wind_direction_10m: number[]
  weather_code: number[]
}

export interface DailyWeather {
  time: string[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_sum: number[]
  sunrise: string[]
  sunset: string[]
  weather_code: number[]
}

export interface ForecastResponse {
  latitude: number
  longitude: number
  timezone: string
  current: CurrentWeather
  hourly: HourlyWeather
  daily: DailyWeather
}

// Nominatim types

export interface NominatimResult {
  place_id: number
  display_name: string
  lat: string
  lon: string
  name: string
  address?: {
    city?: string
    town?: string
    village?: string
    country?: string
  }
}

// RainViewer types

export interface RadarFrame {
  time: number
  path: string
}

export interface RainViewerResponse {
  host: string
  radar: {
    past: RadarFrame[]
    nowcast: RadarFrame[]
  }
  satellite: {
    infrared: RadarFrame[]
  }
}

// MeteoAlarm types

export type AlertLevel = 'green' | 'yellow' | 'orange' | 'red'

export interface WeatherAlert {
  id: string
  title: string
  summary: string
  published: string
  updated: string
  level: AlertLevel
  region: string
  phenomenon: string
}

// Shared location type

export interface Location {
  lat: number
  lon: number
  name: string
  displayName: string
}
