import { useWeather } from '../hooks/useWeather'
import { useGeolocation } from '../hooks/useGeolocation'
import { useWarnings } from '../hooks/useWarnings'
import { useStore } from '../store/useStore'
import { SearchBar } from '../components/SearchBar/SearchBar'
import { CurrentWeather } from '../components/CurrentWeather/CurrentWeather'
import { HourlyForecast } from '../components/HourlyForecast/HourlyForecast'
import { DailyForecast } from '../components/DailyForecast/DailyForecast'
import { WeatherSkeleton } from '../components/Skeleton/WeatherSkeleton'
import { ErrorBoundary } from '../components/ErrorBoundary/ErrorBoundary'
import { useTranslation } from 'react-i18next'

export function Home() {
  const { t } = useTranslation()
  const { forecast, loading } = useWeather()
  const { warnings } = useWarnings()
  useGeolocation()

  const location = useStore((s) => s.location)

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-6">
      <SearchBar />

      {warnings.length > 0 && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl bg-orange-100 px-4 py-3 text-sm text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
        >
          ⚠️ {warnings.length} active warning{warnings.length > 1 ? 's' : ''} for {location.name}
        </div>
      )}

      <ErrorBoundary>
        {loading ? (
          <div aria-busy="true" aria-label={t('loading')}>
            <WeatherSkeleton />
          </div>
        ) : forecast ? (
          <div className="flex flex-col gap-4 animate-fade-in">
            <CurrentWeather forecast={forecast} />
            <HourlyForecast forecast={forecast} />
            <DailyForecast forecast={forecast} />
          </div>
        ) : (
          <p className="text-center text-slate-400 py-12">{t('error_fetch')}</p>
        )}
      </ErrorBoundary>
    </main>
  )
}
