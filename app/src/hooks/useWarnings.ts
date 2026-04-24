import { useEffect } from 'react'
import { fetchWarnings } from '../api/meteoAlarm'
import { useStore } from '../store/useStore'

export function useWarnings() {
  const setWarnings = useStore((s) => s.setWarnings)
  const warnings = useStore((s) => s.warnings)

  useEffect(() => {
    fetchWarnings()
      .then(setWarnings)
      .catch(() => {
        // warnings feed unavailable — fail silently, page still loads
      })
  }, [setWarnings])

  return { warnings }
}
