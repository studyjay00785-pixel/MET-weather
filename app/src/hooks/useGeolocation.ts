import { useState, useEffect } from 'react'
import { reverseGeocode } from '../api/nominatim'
import { useStore } from '../store/useStore'

export function useGeolocation() {
  const setLocation = useStore((s) => s.setLocation)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) return

    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const loc = await reverseGeocode(pos.coords.latitude, pos.coords.longitude)
          setLocation(loc)
        } catch {
          // silently fall back to Brussels default
        } finally {
          setLoading(false)
        }
      },
      () => {
        setError('Location access denied')
        setLoading(false)
      },
      { timeout: 8000 },
    )
  }, [setLocation])

  return { loading, error }
}
