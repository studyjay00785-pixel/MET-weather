import { useEffect } from 'react'
import { fetchForecast } from '../api/openMeteo'
import { useStore } from '../store/useStore'

const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

export function useWeather() {
  const location = useStore((s) => s.location)
  const forecast = useStore((s) => s.forecast)
  const forecastFetchedAt = useStore((s) => s.forecastFetchedAt)
  const setForecast = useStore((s) => s.setForecast)

  useEffect(() => {
    const stale = !forecastFetchedAt || Date.now() - forecastFetchedAt > CACHE_TTL_MS
    if (!stale) return

    fetchForecast(location.lat, location.lon)
      .then(setForecast)
      .catch(console.error)
  }, [location, forecastFetchedAt, setForecast])

  return { forecast, loading: !forecast }
}
