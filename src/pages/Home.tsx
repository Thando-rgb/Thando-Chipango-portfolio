import React, { useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { PageShell } from '../components/layout'
import { Hero, ProjectGrid, ProjectPreviewDialog } from '../components/sections'
import { Reveal, SectionLabel } from '../components/shared'
import { contact, type Project } from '../data'
import { useSeo } from '../hooks'

const Home: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useSeo({
    title: 'Thando Chipango | Developer & Creative Problem Solver',
    description:
      'Thando Chipango is a developer and IT student in Lilongwe, Malawi. Explore thoughtful web platforms, network security tools, and real-world problem solving.',
    canonical: 'https://thando-portfolio-swart.vercel.app/',
  })

  return (
    <PageShell>
      <Hero />
      <ProjectGrid mode="featured" onProject={setSelectedProject} />
      <section className="home-about section-space" aria-labelledby="home-about-title">
        <div className="container home-about-grid">
          <Reveal className="home-about-heading">
            <SectionLabel number="02">BEYOND THE CODE</SectionLabel>
            <h2 className="section-title" id="home-about-title">A curious mind.<br />A builder at heart<span className="green-period">.</span></h2>
            <a href="/about/" className="text-link">More about me &amp; my journey <ArrowUpRight aria-hidden="true" size={16} /></a>
          </Reveal>
          <Reveal className="home-about-copy" delay={0.1}>
            <p>I'm Thando Chipango, an IT student, Data Science enthusiast and developer from Lilongwe, Malawi. I care about technology that does something useful, not just something impressive.</p>
            <p>My work sits at the intersection of full-stack development, data analysis, and cybersecurity — from cleaning 66,000+ records in Python and SQL to building a network intrusion detection system and a poultry platform used by local farmers.</p>
            <a href={contact.cv} target="_blank" rel="noreferrer" download="Thando_Chipango_CV.pdf" className="cv-link">Download CV <Download aria-hidden="true" size={14} /></a>
          </Reveal>
        </div>
      </section>
      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="container home-contact-inner">
          <Reveal>
            <h2 id="home-contact-title">Let's build<br />something good<span className="green-period">.</span></h2>
            <p>Have an interesting problem, a project in mind, or an opportunity to share? I'd love to hear from you.</p>
            <a href="/contact/" className="button button-dark">Start a conversation <ArrowUpRight aria-hidden="true" size={17} /></a>
          </Reveal>
        </div>
      </section>
      {selectedProject && (
        <ProjectPreviewDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </PageShell>
  )
}

export default Home