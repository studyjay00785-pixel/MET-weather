import { useTranslation } from 'react-i18next'
import { RadarMap } from '../components/RadarMap/RadarMap'

export function Radar() {
  const { t } = useTranslation()

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="mb-4 text-xl font-bold text-slate-800 dark:text-white">{t('radar')}</h1>
      <RadarMap />
    </main>
  )
}
