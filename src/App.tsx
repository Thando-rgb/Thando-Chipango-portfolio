import React from 'react'
import Home from './pages/Home'
import WorkIndex from './pages/WorkIndex'
import WorkCaseStudy from './pages/WorkCaseStudy'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

function resolvePage(): React.ReactNode {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/') return <Home />
  if (path === '/work') return <WorkIndex />
  if (path.startsWith('/work/')) {
    const slug = path.split('/')[2] ?? ''
    return <WorkCaseStudy slug={slug} />
  }
  if (path === '/about') return <AboutPage />
  if (path === '/contact') return <ContactPage />
  return <Home />
}

const App: React.FC = () => {
  return resolvePage()
}

export default App