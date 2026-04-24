import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useStore } from './store/useStore'
import { Navbar } from './components/Navbar/Navbar'
import { Home } from './pages/Home'
import { Forecast } from './pages/Forecast'
import { Warnings } from './pages/Warnings'
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary'

// Heavy pages lazy-loaded to keep initial bundle small
const Radar   = lazy(() => import('./pages/Radar').then((m) => ({ default: m.Radar })))
const Climate = lazy(() => import('./pages/Climate').then((m) => ({ default: m.Climate })))

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
    </div>
  )
}

export default function App() {
  const darkMode = useStore((s) => s.darkMode)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <BrowserRouter>
          <Navbar />
          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/"         element={<Home />} />
                <Route path="/forecast" element={<Forecast />} />
                <Route path="/radar"    element={<Radar />} />
                <Route path="/warnings" element={<Warnings />} />
                <Route path="/climate"  element={<Climate />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
      </div>
    </div>
  )
}
