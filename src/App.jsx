import React, { lazy, Suspense } from 'react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import BuildCursor from './components/BuildCursor'
import Home from './pages/Home'
import { RouterProvider, usePath } from './router'

// The two world pages load on demand; the home page is in the main bundle.
const Security = lazy(() => import('./pages/Security'))
const Games = lazy(() => import('./pages/Games'))

const ROUTES = {
  '/': Home,
  '/security': Security,
  '/games': Games,
}

const SKIP = {
  '/': ['#building', 'Skip to what I’m building'],
  '/security': ['#aifortess', 'Skip to the security lab'],
  '/games': ['#aghori', 'Skip to the game'],
}

const Page = () => {
  const path = usePath()
  const View = ROUTES[path] || Home
  const [skipTo, skipLabel] = SKIP[path] || SKIP['/']
  return (
    <div className={`min-h-screen text-veil overflow-x-clip ${path === '/games' ? 'bg-ash-void' : ''}`}>
      <a
        href={skipTo}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-varuna focus:text-rahu-void focus:px-4 focus:py-2"
      >
        {skipLabel}
      </a>
      {/* The grid-snap cursor belongs to the lab; the games world has none. */}
      {path !== '/games' && <BuildCursor />}
      <Navigation />
      <main>
        <Suspense fallback={<div className="min-h-[100svh]" />}>
          <View key={path} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

const App = () => (
  <RouterProvider>
    <Page />
  </RouterProvider>
)

export default App
