import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useStore } from '../../store/useStore'

const LANGS = ['en', 'fr', 'nl', 'de'] as const

export function Navbar() {
  const { t, i18n } = useTranslation()
  const { darkMode, toggleDarkMode, language, setLanguage } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)

  function switchLang(lang: typeof LANGS[number]) {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 font-bold text-blue-700 dark:text-blue-400">
          <span className="text-xl" aria-hidden="true">🌤️</span> MET
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-5" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>{t('nav_home')}</NavLink>
          <NavLink to="/forecast" className={linkClass}>{t('nav_forecast')}</NavLink>
          <NavLink to="/radar" className={linkClass}>{t('radar')}</NavLink>
          <NavLink to="/warnings" className={linkClass}>{t('warnings')}</NavLink>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <div className="flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            {LANGS.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => switchLang(lang)}
                aria-pressed={language === lang}
                className={`px-2 py-1 text-xs font-medium uppercase transition-colors ${
                  language === lang
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="sm:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 flex flex-col gap-3"
        >
          {([['/', t('nav_home'), true], ['/forecast', t('nav_forecast'), false], ['/radar', t('radar'), false], ['/warnings', t('warnings'), false]] as const).map(
            ([to, label, end]) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={linkClass}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ),
          )}
          {/* Language switcher in mobile menu */}
          <div className="flex gap-1 pt-1">
            {LANGS.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => { switchLang(lang); setMenuOpen(false) }}
                aria-pressed={language === lang}
                className={`rounded px-2.5 py-1 text-xs font-medium uppercase transition-colors ${
                  language === lang
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
