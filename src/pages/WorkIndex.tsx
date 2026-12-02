import React from 'react'
import { PageShell } from '../components/layout'
import { ProjectGrid } from '../components/sections'
import { useSeo } from '../hooks'

const WorkIndex: React.FC = () => {
  useSeo({
    title: 'Selected Work | Thando Chipango',
    description:
      'A selection of projects across web development, cybersecurity, and data science — each with a full case study on problem, approach, and outcome.',
    canonical: 'https://thando-portfolio-swart.vercel.app/work/',
  })

  return (
    <PageShell active="/work/">
      <ProjectGrid mode="index" />
    </PageShell>
  )
}

export default WorkIndex