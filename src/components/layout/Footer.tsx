import React from 'react'
import { ArrowUp, Mail } from 'lucide-react'
import { contact } from '../../data'
import { SocialLinks } from '../shared'

const Footer: React.FC = () => {
  const year = new Date().getFullYear()

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col footer-brand">
          <a href="/" className="wordmark" aria-label="Thando Chipango, back to home">
            tc<span>.</span>
          </a>
          <p className="footer-copyright">&copy; {year} Thando Chipango</p>
          <p className="footer-made">Made with intention. Rooted in Malawi.</p>
        </div>

        <div className="footer-col footer-privacy">
          <h4 className="footer-heading">Privacy &amp; Legal</h4>
          <ul className="footer-links">
            <li><a href="/privacy-policy.html">Privacy Policy</a></li>
            <li><a href="/terms-of-use.html">Terms of Use</a></li>
            <li><a href="/cookie-policy.html">Cookie Policy</a></li>
          </ul>
        </div>

        <div className="footer-col footer-connect">
          <h4 className="footer-heading">Keep in touch</h4>
          <SocialLinks className="footer-social-links" />
          <div className="footer-newsletter">
            <label htmlFor="footer-newsletter" className="footer-newsletter-label">
              Newsletter
            </label>
            <a
              href={`mailto:${contact.email}?subject=Newsletter%20signup&body=Hi%20Thando%2C%20I%27d%20like%20to%20join%20your%20newsletter.`}
              className="footer-newsletter-link"
              aria-label="Join the newsletter"
            >
              Join the list <Mail size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-col footer-action">
          <button type="button" className="back-to-top" onClick={scrollToTop}>
            Back to top <ArrowUp aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer