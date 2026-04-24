import { useTranslation } from 'react-i18next'
import { useStore } from '../../store/useStore'
import { getWeatherInfo, getWindDirection } from '../../utils/weatherCodes'
import { formatTemp, formatWind, formatTime } from '../../utils/formatters'
import type { ForecastResponse } from '../../types/weather'

interface Props {
  forecast: ForecastResponse
}

export function CurrentWeather({ forecast }: Props) {
  const { t } = useTranslation()
  const location = useStore((s) => s.location)
  const { current, daily } = forecast
  const info = getWeatherInfo(current.weather_code)
  const windDir = getWindDirection(current.wind_direction_10m)

  const sunrise = daily.sunrise[0] ? formatTime(daily.sunrise[0]) : '—'
  const sunset  = daily.sunset[0]  ? formatTime(daily.sunset[0])  : '—'

  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-6 text-white shadow-lg dark:from-blue-800 dark:to-slate-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium opacity-80">{location.name}</p>
          <p className="mt-1 text-6xl font-bold leading-none">{formatTemp(current.temperature_2m)}</p>
          <p className="mt-2 text-lg opacity-90">{info.label}</p>
        </div>
        <span className="text-7xl" role="img" aria-label={info.label}>{info.icon}</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label={t('humidity')}     value={`${current.relative_humidity_2m}%`} />
        <Stat label={t('wind')}         value={`${formatWind(current.wind_speed_10m)} ${windDir}`} />
        <Stat label={t('precipitation')} value={`${current.precipitation} mm`} />
        <Stat label={t('sunrise')} value={sunrise} extra={`↓ ${sunset}`} />
      </div>
    </div>
  )
}

function Stat({ label, value, extra }: { label: string; value: string; extra?: string }) {
  return (
    <div className="rounded-xl bg-white/10 px-3 py-2">
      <p className="text-xs opacity-70">{label}</p>
      <p className="mt-0.5 text-sm font-semibold">{value}</p>
      {extra && <p className="text-xs opacity-70">{extra}</p>}
    </div>
  )
}
