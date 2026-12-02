import React from 'react'
import { PageShell } from '../components/layout'
import { About, Currently, Journey } from '../components/sections'
import { useSeo } from '../hooks'

const AboutPage: React.FC = () => {
  useSeo({
    title: 'About & Experience | Thando Chipango',
    description:
      'The story, skills, and journey behind Thando Chipango — IT student and developer in Lilongwe, Malawi, working across full-stack development, data, and cybersecurity.',
    canonical: 'https://thando-portfolio-swart.vercel.app/about/',
  })

  return (
    <PageShell active="/about/">
      <About />
      <Journey />
      <Currently />
    </PageShell>
  )
}

export default AboutPage