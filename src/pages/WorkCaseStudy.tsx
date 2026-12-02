import React from 'react'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { PageShell } from '../components/layout'
import ProjectPreview from '../components/ProjectPreview'
import { Reveal, SectionLabel } from '../components/shared'
import { projects } from '../data'
import { useSeo } from '../hooks'

const WorkCaseStudy: React.FC<{ slug: string }> = ({ slug }) => {
  const index = projects.findIndex((project) => project.id === slug)
  const project = projects[index]

  useSeo({
    title: project ? `${project.title} | Thando Chipango` : 'Project not found | Thando Chipango',
    description: project ? project.description : 'This project could not be found.',
    canonical: project ? `https://thando-portfolio-swart.vercel.app/work/${project.id}/` : undefined,
  })

  if (!project) {
    return (
      <PageShell active="/work/">
        <section className="section-space">
          <div className="container">
            <SectionLabel number="404">NOT FOUND</SectionLabel>
            <h1 className="section-title">This project doesn't exist<span className="green-period">.</span></h1>
            <p style={{ marginTop: 24 }}><a className="text-link" href="/work/">Back to all work <ArrowLeft aria-hidden="true" size={15} /></a></p>
          </div>
        </section>
      </PageShell>
    )
  }

  return (
    <PageShell active="/work/">
      <article className="case-study">
        <header className="case-header">
          <div className="container">
            <Reveal>
              <a className="text-link case-back-link" href="/work/"><ArrowLeft aria-hidden="true" size={15} />Back to projects</a>
              <SectionLabel number={project.number}>SELECTED WORK</SectionLabel>
              <p className="case-meta mono">{project.discipline} <span>/</span> {project.year}</p>
              <h1 className="case-title">{project.title}<span className="green-period">.</span></h1>
              <p className="case-description">{project.description}</p>
              <div className="project-stack mono">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </Reveal>
          </div>
        </header>
        <div className="container case-hero-art">
          <ProjectPreview kind={project.preview} />
          {(project.preview === 'nids' || project.preview === 'poultry') && (
            <p className="preview-disclaimer">Interface illustration with sample data, representing the project's core functionality.</p>
          )}
        </div>
        <div className="container case-body">
          <div className="case-study-layout">
            <div className="case-study-narrative">
              <section>
                <h2>The problem</h2>
                <p>{project.challenge}</p>
              </section>
              <section>
                <h2>Your role</h2>
                <p>{project.role}</p>
              </section>
              <section>
                <h2>The approach</h2>
                <p>{project.approach}</p>
              </section>
              <section>
                <h2>Key decisions &amp; trade-offs</h2>
                <ul className="case-decisions">
                  {project.decisions.map((decision) => <li key={decision}>{decision}</li>)}
                </ul>
              </section>
              <section>
                <h2>The result</h2>
                <p>{project.outcome}</p>
              </section>
            </div>
            <aside className="case-study-scope">
              <h2>Under the hood</h2>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}><Check aria-hidden="true" size={14} /><span>{feature}</span></li>
                ))}
              </ul>
              <div className="case-study-links">
                {project.live && <a className="button button-dark" href={project.live} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight aria-hidden="true" size={15} /></a>}
                {project.github && <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer">View source code <ArrowUpRight aria-hidden="true" size={15} /></a>}
                <a className="text-link" href="/contact/">Discuss this project <ArrowUpRight aria-hidden="true" size={14} /></a>
              </div>
            </aside>
          </div>
          <nav className="case-pagination case-pagination-single" aria-label="Project navigation">
            <a href="/work/" className="text-link"><ArrowLeft aria-hidden="true" size={15} />Back to projects</a>
          </nav>
        </div>
      </article>
    </PageShell>
  )
}

export default WorkCaseStudy