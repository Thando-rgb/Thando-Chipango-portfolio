import React, { useEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import ProjectPreview from '../ProjectPreview'
import type { Project } from '../../data'

interface ProjectPreviewDialogProps {
  project: Project
  onClose: () => void
}

const ProjectPreviewDialog: React.FC<ProjectPreviewDialogProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="modal project-preview-modal"
      aria-labelledby="project-preview-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="modal-topbar">
        <span className="mono">SELECTED WORK / {project.number}</span>
        <button className="modal-close" aria-label="Close preview" onClick={onClose}>
          <X aria-hidden="true" size={22} />
        </button>
      </div>
      <m.div className="modal-content" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <div className="project-preview-art">
          <ProjectPreview kind={project.preview} />
          {(project.preview === 'nids' || project.preview === 'poultry') && (
            <p className="preview-disclaimer">Interface illustration with sample data.</p>
          )}
        </div>
        <p className="mono project-preview-meta">{project.discipline} <span>/</span> {project.year}</p>
        <h2 id="project-preview-title" className="project-preview-title">{project.title}<span className="green-period">.</span></h2>
        <p className="project-preview-description">{project.description}</p>
        <div className="project-stack mono">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <a className="button button-dark project-preview-cta" href={`/work/${project.id}/`}>
          View full case study <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </m.div>
    </dialog>
  )
}

export default ProjectPreviewDialog