import { useWarnings } from '../hooks/useWarnings'
import { useTranslation } from 'react-i18next'

const LEVEL_STYLES: Record<string, string> = {
  red:    'bg-red-100 border-red-400 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  orange: 'bg-orange-100 border-orange-400 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  yellow: 'bg-yellow-100 border-yellow-400 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  green:  'bg-green-100 border-green-400 text-green-800 dark:bg-green-900/30 dark:text-green-300',
}

export function Warnings() {
  const { t } = useTranslation()
  const { warnings } = useWarnings()

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="mb-4 text-xl font-bold text-slate-800 dark:text-white">{t('warnings')}</h1>
      {warnings.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">{t('no_warnings')}</p>
      ) : (
        <div className="flex flex-col gap-3">
          {warnings.map((w) => (
            <div key={w.id} className={`rounded-xl border-l-4 px-4 py-3 ${LEVEL_STYLES[w.level]}`}>
              <p className="font-semibold">{w.title}</p>
              <p className="mt-1 text-sm opacity-80">{w.summary}</p>
              <p className="mt-1 text-xs opacity-60">{w.region}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
