import { useWeather } from '../hooks/useWeather'
import { HourlyForecast } from '../components/HourlyForecast/HourlyForecast'
import { DailyForecast } from '../components/DailyForecast/DailyForecast'
import { useTranslation } from 'react-i18next'

export function Forecast() {
  const { t } = useTranslation()
  const { forecast, loading } = useWeather()

  if (loading) return <p className="p-8 text-center text-slate-400">{t('loading')}</p>
  if (!forecast) return null

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-6">
      <HourlyForecast forecast={forecast} />
      <DailyForecast forecast={forecast} />
    </main>
  )
}
