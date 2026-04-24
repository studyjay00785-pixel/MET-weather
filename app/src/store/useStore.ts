import { create } from 'zustand'
import type { Location, ForecastResponse, WeatherAlert } from '../types/weather'

const BRUSSELS: Location = {
  lat: 50.85,
  lon: 4.35,
  name: 'Brussels',
  displayName: 'Brussels, Belgium',
}

interface Store {
  location: Location
  setLocation: (loc: Location) => void

  language: 'en' | 'fr' | 'nl' | 'de'
  setLanguage: (lang: 'en' | 'fr' | 'nl' | 'de') => void

  darkMode: boolean
  toggleDarkMode: () => void

  forecast: ForecastResponse | null
  forecastFetchedAt: number | null
  setForecast: (data: ForecastResponse) => void

  warnings: WeatherAlert[]
  setWarnings: (alerts: WeatherAlert[]) => void
}

export const useStore = create<Store>((set) => ({
  location: BRUSSELS,
  setLocation: (loc) => set({ location: loc, forecast: null, forecastFetchedAt: null }),

  language: 'en',
  setLanguage: (language) => set({ language }),

  darkMode: false,
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

  forecast: null,
  forecastFetchedAt: null,
  setForecast: (data) => set({ forecast: data, forecastFetchedAt: Date.now() }),

  warnings: [],
  setWarnings: (warnings) => set({ warnings }),
}))
