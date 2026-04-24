import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { searchCity, nominatimToLocation } from '../../api/nominatim'
import { useStore } from '../../store/useStore'
import type { NominatimResult } from '../../types/weather'

export function SearchBar() {
  const { t } = useTranslation()
  const setLocation = useStore((s) => s.setLocation)
  const locationName = useStore((s) => s.location.name)

  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [results, setResults] = useState<NominatimResult[]>([])
  const [open, setOpen] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // When location resolves from geolocation, clear any stale query so the
  // city name shows through the placeholder logic below.
  useEffect(() => {
    setQuery('')
  }, [locationName])

  useEffect(() => {
    if (query.length < 2) { setResults([]); setOpen(false); return }

    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      const res = await searchCity(query).catch(() => [])
      setResults(res)
      setOpen(res.length > 0)
    }, 400)

    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query])

  function select(result: NominatimResult) {
    setLocation(nominatimToLocation(result))
    setQuery('')
    setResults([])
    setOpen(false)
  }

  function handleBlur() {
    // Small delay so click on a result fires before blur clears the dropdown
    setTimeout(() => { setFocused(false); setOpen(false) }, 150)
  }

  // While not focused and no query typed, show current city name in the input
  const displayValue = !focused && query === '' ? locationName : query

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">📍</span>
        <input
          type="search"
          value={displayValue}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { setFocused(true); setQuery('') }}
          onBlur={handleBlur}
          placeholder={focused ? t('search_placeholder') : locationName}
          aria-label={t('search_placeholder')}
          aria-autocomplete="list"
          aria-expanded={open}
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm shadow-sm outline-none focus:ring-2 focus:ring-blue-400 dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:placeholder-slate-400"
        />
      </div>

      {open && (
        <ul
          role="listbox"
          className="absolute z-50 mt-1 w-full rounded-xl border border-slate-200 bg-white shadow-lg dark:bg-slate-800 dark:border-slate-700"
        >
          {results.map((r) => (
            <li key={r.place_id}>
              <button
                type="button"
                role="option"
                aria-selected={false}
                onClick={() => select(r)}
                className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-blue-50 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {r.display_name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
