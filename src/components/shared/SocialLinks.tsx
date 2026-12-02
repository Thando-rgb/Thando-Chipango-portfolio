import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact } from '../../data'

interface SocialLinksProps {
  className?: string
}

const SocialLinks: React.FC<SocialLinksProps> = ({ className = '' }) => {
  return (
    <div className={`social-links ${className}`.trim()}>
      <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <img src="/icons/github.svg" alt="" width="18" height="18" aria-hidden="true" />
        <span>GitHub</span>
        <ArrowUpRight aria-hidden="true" size={13} className="social-arrow" />
      </a>
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <img src="/icons/linkedin.svg" alt="" width="18" height="18" aria-hidden="true" />
        <span>LinkedIn</span>
        <ArrowUpRight aria-hidden="true" size={13} className="social-arrow" />
      </a>
      <a href={`mailto:${contact.email}`} aria-label="Email Thando">
        <img src="/icons/gmail.svg" alt="" width="18" height="18" aria-hidden="true" />
        <span>Email</span>
        <ArrowUpRight aria-hidden="true" size={13} className="social-arrow" />
      </a>
    </div>
  )
}

export default SocialLinks