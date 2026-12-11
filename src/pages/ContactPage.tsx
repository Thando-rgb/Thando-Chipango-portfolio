import React from 'react'
import { Check, Copy } from 'lucide-react'
import { PageShell } from '../components/layout'
import ContactForm from '../components/ContactForm'
import { Reveal, SectionLabel, SocialLinks } from '../components/shared'
import { contact } from '../data'
import { useCopy, useSeo } from '../hooks'

const ContactPage: React.FC = () => {
  const { copy, copyState } = useCopy()
  useSeo({
    title: 'Thando Chipango | Contact',
    description:
      'Get in touch with Thando Chipango — a developer and IT student in Lilongwe, Malawi. Email, phone, or a quick project enquiry.',
    canonical: 'https://thando-portfolio-swart.vercel.app/contact/',
  })

  return (
    <PageShell active="/contact/">
      <section className="contact-page section-space" aria-labelledby="contact-title">
        <div className="container">
          <Reveal>
            <SectionLabel number="05">LET'S MAKE SOMETHING HAPPEN</SectionLabel>
            <div className="contact-layout">
              <div>
                <h1 id="contact-title"><span className="sr-only">Thando Chipango — </span>Let's build<br />something good<span className="green-period">.</span></h1>
                <div className="email-line">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <button className="copy-button" onClick={() => void copy(contact.email)} aria-label={copyState === 'copied' ? 'Email address copied' : 'Copy email address'} title="Copy email address">
                    {copyState === 'copied' ? <Check aria-hidden="true" size={17} /> : <Copy aria-hidden="true" size={17} />}
                  </button>
                </div>
                <span className="copy-feedback" role="status">{copyState === 'copied' ? 'Email address copied.' : copyState === 'error' ? 'Select the address above to copy it.' : '\u00a0'}</span>
                <div className="phone-line">
                  <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                </div>
              </div>
              <div className="contact-aside">
                <p>Have an interesting problem, a project in mind, or an opportunity to share? I'd love to hear from you.</p>
                <span className="contact-note mono"><i /> OPEN TO GOOD CONVERSATIONS</span>
                <ul className="contact-guide">
                  <li>Based in Lilongwe, Malawi — Central Africa Time (CAT, UTC+2).</li>
                  <li>A quick note on the idea, the challenge, or the outcome you're after goes a long way.</li>
                  <li>Usually replies within a couple of days.</li>
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <ContactForm />
          </Reveal>
          <div className="social-row">
            <span className="mono">FIND ME ELSEWHERE</span>
            <SocialLinks className="contact-social-links" />
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default ContactPage