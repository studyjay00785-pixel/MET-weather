function Shimmer({ className }: { className: string }) {
  return (
    <div className={`animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700 ${className}`} />
  )
}

export function WeatherSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {/* CurrentWeather shimmer */}
      <Shimmer className="h-44 rounded-2xl" />

      {/* HourlyForecast shimmer */}
      <div className="rounded-2xl bg-white dark:bg-slate-800 p-4 shadow-sm">
        <Shimmer className="mb-3 h-4 w-32" />
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <Shimmer key={i} className="h-20 w-14 shrink-0" />
          ))}
        </div>
        <Shimmer className="mt-4 h-32" />
      </div>

      {/* DailyForecast shimmer */}
      <div className="rounded-2xl bg-white dark:bg-slate-800 p-4 shadow-sm">
        <Shimmer className="mb-3 h-4 w-28" />
        {Array.from({ length: 7 }).map((_, i) => (
          <Shimmer key={i} className="my-2 h-8" />
        ))}
      </div>
    </div>
  )
}
