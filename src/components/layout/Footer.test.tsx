import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('renders the brand wordmark linking back to home', () => {
    render(<Footer />)
    const wordmark = screen.getByRole('link', { name: /thando chipango, back to home/i })
    expect(wordmark).toHaveAttribute('href', '/')
    expect(wordmark).toHaveTextContent('tc.')
  })

  it('renders the current copyright year', () => {
    render(<Footer />)
    const copyright = screen.getByText(/Thando Chipango/, { selector: '.footer-copyright' })
    expect(copyright.textContent).toContain(new Date().getFullYear().toString())
  })

  it('renders the Privacy & Legal column with the three legal links', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: /privacy & legal/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute('href', '/privacy-policy.html')
    expect(screen.getByRole('link', { name: /terms of use/i })).toHaveAttribute('href', '/terms-of-use.html')
    expect(screen.getByRole('link', { name: /cookie policy/i })).toHaveAttribute('href', '/cookie-policy.html')
  })

  it('renders the Keep in touch column with brand-colored social icon links', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: /keep in touch/i })).toBeInTheDocument()
    const github = screen.getByRole('link', { name: /github/i })
    expect(github).toHaveAttribute('href', 'https://github.com/Thando-rgb')
    expect(github.querySelector('img')).toHaveAttribute('src', '/icons/github.svg')
    const linkedin = screen.getByRole('link', { name: /linkedin/i })
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/thando-chipango')
    expect(linkedin.querySelector('img')).toHaveAttribute('src', '/icons/linkedin.svg')
    const email = screen.getByRole('link', { name: /email thando/i })
    expect(email).toHaveAttribute('href', 'mailto:thandochipango21@gmail.com')
    expect(email.querySelector('img')).toHaveAttribute('src', '/icons/gmail.svg')
  })

  it('renders a mailto-based newsletter signup', () => {
    render(<Footer />)
    const newsletter = screen.getByRole('link', { name: /join the newsletter/i })
    expect(newsletter).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
    expect(newsletter).toHaveAttribute('href', expect.stringContaining('Newsletter%20signup'))
  })

  it('renders a back to top button', () => {
    render(<Footer />)
    expect(screen.getByRole('button', { name: /back to top/i })).toBeInTheDocument()
  })
})