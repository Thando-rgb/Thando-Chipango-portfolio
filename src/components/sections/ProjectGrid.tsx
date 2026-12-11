import React, { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ProjectPreview from '../ProjectPreview'
import { contact, projects, type Project, type ProjectCategory } from '../../data'
import { Reveal, SectionLabel } from '../shared'

const filters: { label: string; category: ProjectCategory | 'All work' }[] = [
  { label: 'All work', category: 'All work' },
  { label: 'Web development', category: 'Web development' },
  { label: 'Cybersecurity', category: 'Cybersecurity' },
  { label: 'Data Science', category: 'Data/AI' },
]

function ProjectCard({ project, onProject }: { project: Project; onProject?: (project: Project) => void }) {
  const interactive = onProject
    ? (event: React.MouseEvent) => {
        event.preventDefault()
        onProject(project)
      }
    : undefined

  return (
    <m.article className="project" layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
      <a className="project-image-button" href={`/work/${project.id}/`} aria-label={`Explore ${project.title}`} onClick={interactive}>
        <ProjectPreview kind={project.preview} />
        <span className="preview-action">{onProject ? 'Quick look' : 'Explore project'} <ArrowUpRight aria-hidden="true" size={16} /></span>
      </a>
      <div className="project-meta mono"><span>{project.discipline}</span><span>{project.year}</span></div>
      <h3><a className="project-title-button" href={`/work/${project.id}/`} onClick={interactive}>{project.title}<ArrowUpRight aria-hidden="true" size={23} strokeWidth={1.5} /></a></h3>
      <p className="project-description">{project.description}</p>
    </m.article>
  )
}

interface ProjectGridProps {
  mode?: 'index' | 'featured'
  onProject?: (project: Project) => void
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ mode = 'index', onProject }) => {
  const [filter, setFilter] = useState<'All work' | ProjectCategory>('All work')
  const isIndex = mode === 'index'
  const WorkTitle = isIndex ? 'h1' : 'h2'
  const source = isIndex ? projects : projects.slice(0, 4)
  const visibleProjects = !isIndex || filter === 'All work' ? source : source.filter((project) => project.category === filter)

  return (
    <section className="work-section section-space" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="01">SELECTED WORK</SectionLabel>
          <div className="section-heading-row">
            <WorkTitle id="work-title" className="section-title">{isIndex && <span className="sr-only">Thando Chipango — </span>}Ideas, made real<span className="green-period">.</span></WorkTitle>
            <p>{isIndex ? <>A few things I've built, explained in depth.<br />Different challenges. The same intention.</> : <>A selection of things I've built.<br />Different challenges. The same intention.</>}</p>
          </div>
        </Reveal>
        {isIndex && (
          <>
            <div className="work-toolbar">
              <div className="work-filters" aria-label="Filter projects">
                {filters.map((item) => {
                  const count = item.category === 'All work' ? projects.length : projects.filter((project) => project.category === item.category).length
                  return (
                    <button key={item.label} onClick={() => setFilter(item.category)} aria-pressed={filter === item.category} className={`filter-button ${filter === item.category ? 'is-active' : ''}`}>
                      {item.label} <span className="mono">{String(count).padStart(2, '0')}</span>
                    </button>
                  )
                })}
              </div>
              <a href={contact.github} target="_blank" rel="noreferrer" className="text-link github-work">More on GitHub <ArrowUpRight aria-hidden="true" size={15} /></a>
            </div>
            <span className="sr-only" aria-live="polite">Showing {visibleProjects.length} {filter === 'All work' ? '' : filter.toLowerCase()} projects.</span>
          </>
        )}
        <m.div className="project-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onProject={onProject} />
            ))}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  )
}

export default ProjectGrid