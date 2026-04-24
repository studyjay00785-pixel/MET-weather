import { useTranslation } from 'react-i18next'
import { getWeatherInfo } from '../../utils/weatherCodes'
import { formatTemp, formatDay } from '../../utils/formatters'
import type { ForecastResponse } from '../../types/weather'

interface Props {
  forecast: ForecastResponse
}

export function DailyForecast({ forecast }: Props) {
  const { t } = useTranslation()
  const { daily } = forecast

  const days = daily.time.map((time, i) => ({
    time,
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
    rain: daily.precipitation_sum[i],
    code: daily.weather_code[i],
  }))

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-800">
      <h2 className="mb-3 text-sm font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
        {t('daily_forecast')}
      </h2>

      <div className="divide-y divide-slate-100 dark:divide-slate-700">
        {days.map((day) => {
          const info = getWeatherInfo(day.code)
          return (
            <div key={day.time} className="flex items-center gap-3 py-2.5">
              <span className="w-24 text-sm text-slate-500 dark:text-slate-400">{formatDay(day.time)}</span>
              <span className="text-xl" role="img" aria-label={info.label}>{info.icon}</span>
              <span className="flex-1 text-sm text-slate-600 dark:text-slate-300">{info.label}</span>
              <span className="text-xs text-blue-500">{day.rain > 0 ? `${day.rain}mm` : ''}</span>
              <span className="w-16 text-right text-sm font-semibold text-slate-800 dark:text-white">
                {formatTemp(day.max)}
                <span className="font-normal text-slate-400 dark:text-slate-500"> / {formatTemp(day.min)}</span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
