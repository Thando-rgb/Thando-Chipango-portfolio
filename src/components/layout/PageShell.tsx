import React from 'react'
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { Footer, Header } from './index'

interface PageShellProps {
  active?: string
  children: React.ReactNode
}

const PageShell: React.FC<PageShellProps> = ({ active, children }) => {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <LazyMotion features={domAnimation}>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Header active={active} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Analytics />
      </LazyMotion>
    </MotionConfig>
  )
}

export default PageShell