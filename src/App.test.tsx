import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

function setPath(path: string) {
  window.history.pushState({}, '', path)
}

afterEach(() => {
  setPath('/')
})

describe('App routing', () => {
  it('renders the home page at /', () => {
    setPath('/')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Thando Chipango' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /thoughtful code/i })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('home "Explore my work" scrolls to the #work section', () => {
    setPath('/')
    render(<App />)
    expect(screen.getByRole('link', { name: /explore my work/i })).toHaveAttribute('href', '#work')
  })

  it('home project cards open a simple preview dialog with a case-study CTA', () => {
    setPath('/')
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Explore Network Intrusion Detection' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /view full case study/i })).toHaveAttribute(
      'href',
      '/work/network-intrusion-detection/',
    )
  })

  it('renders the work index at /work/', () => {
    setPath('/work/')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /thando chipango.*ideas, made real/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /all work/i })).toHaveAttribute('aria-pressed', 'true')
  })

  it('renders a case study at /work/:slug/ with back to projects and no related work', () => {
    setPath('/work/network-intrusion-detection/')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /network intrusion detection/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /the problem/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /your role/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /key decisions/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /the result/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /back to projects/i }).length).toBeGreaterThan(0)
    expect(screen.queryByRole('heading', { name: /keep exploring/i })).not.toBeInTheDocument()
  })

  it('renders the about page at /about/', () => {
    setPath('/about/')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /thando chipango.*a curious mind/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /always learning/i })).toBeInTheDocument()
  })

  it('renders the contact page at /contact/', () => {
    setPath('/contact/')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /let's build/i })).toBeInTheDocument()
    expect(screen.getByLabelText('Your name')).toBeInTheDocument()
  })

  it('falls back to home for unknown paths', () => {
    setPath('/does-not-exist/')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Thando Chipango' })).toBeInTheDocument()
  })
})