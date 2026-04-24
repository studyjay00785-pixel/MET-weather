import { useTranslation } from 'react-i18next'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'
import { getWeatherInfo } from '../../utils/weatherCodes'
import { formatHour, formatTemp } from '../../utils/formatters'
import type { ForecastResponse } from '../../types/weather'

interface Props {
  forecast: ForecastResponse
}

export function HourlyForecast({ forecast }: Props) {
  const { t } = useTranslation()
  const { hourly } = forecast

  // Start from the current local hour, show next 24 hours
  const now = new Date()
  const currentHourISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}`
  const startIndex = hourly.time.findIndex((t) => t.startsWith(currentHourISO))
  const from = startIndex === -1 ? 0 : startIndex

  const hours = hourly.time.slice(from, from + 24).map((time, i) => ({
    time,
    temp: hourly.temperature_2m[from + i],
    precip: hourly.precipitation_probability[from + i],
    code: hourly.weather_code[from + i],
    wind: hourly.windspeed_10m[from + i],
  }))

  const chartData = hours.map((h) => ({
    label: formatHour(h.time),
    temp: Math.round(h.temp),
  }))

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-800">
      <h2 className="mb-3 text-sm font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
        {t('hourly_forecast')}
      </h2>

      {/* Scrollable icon strip */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {hours.map((h) => {
          const info = getWeatherInfo(h.code)
          return (
            <div key={h.time} className="flex min-w-[56px] flex-col items-center gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">{formatHour(h.time)}</span>
              <span className="text-xl" role="img" aria-label={info.label}>{info.icon}</span>
              <span className="text-sm font-semibold text-slate-800 dark:text-white">{formatTemp(h.temp)}</span>
              <span className="text-xs text-blue-500">{h.precip}%</span>
            </div>
          )
        })}
      </div>

      {/* Temperature line chart */}
      <div className="mt-4 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={3} />
            <YAxis tick={{ fontSize: 10 }} unit="°" />
            <Tooltip formatter={(v) => [`${v}°`, 'Temp']} />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
