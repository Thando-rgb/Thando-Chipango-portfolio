import { render, screen, fireEvent, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Header from './Header'

describe('Header', () => {
  it('renders the wordmark linking back to home', () => {
    render(<Header />)
    const wordmark = screen.getByRole('link', { name: /thando chipango, back to home/i })
    expect(wordmark).toHaveAttribute('href', '/')
  })

  it('renders the main navigation links to pages including Home', () => {
    render(<Header />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: /home/i })).toHaveAttribute('href', '/')
    expect(within(nav).getByRole('link', { name: /work/i })).toHaveAttribute('href', '/work/')
    expect(within(nav).getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about/')
    expect(within(nav).getByRole('link', { name: /contact/i })).toHaveAttribute('href', '/contact/')
  })

  it('marks the active page link with aria-current', () => {
    render(<Header active="/work/" />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: /work/i })).toHaveAttribute('aria-current', 'page')
  })

  it('renders the let\'s talk contact link', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /let's talk/i })).toHaveAttribute('href', '/contact/')
  })

  it('renders the menu toggle button', () => {
    render(<Header />)
    expect(screen.getByRole('button', { name: /open navigation/i })).toBeInTheDocument()
  })

  it('toggles menu open state on click', () => {
    render(<Header />)
    const menuToggle = screen.getByRole('button', { name: /open navigation/i })
    expect(menuToggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(menuToggle)
    expect(menuToggle).toHaveAttribute('aria-expanded', 'true')
    expect(menuToggle).toHaveAccessibleName('Close navigation')

    fireEvent.click(menuToggle)
    expect(menuToggle).toHaveAttribute('aria-expanded', 'false')
    expect(menuToggle).toHaveAccessibleName('Open navigation')
  })

  it('renders mobile navigation when menu is open with Home link', () => {
    render(<Header />)
    const menuToggle = screen.getByRole('button', { name: /open navigation/i })
    fireEvent.click(menuToggle)

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' })
    expect(mobileNav).toBeInTheDocument()
    expect(within(mobileNav).getByRole('link', { name: /home/i })).toBeInTheDocument()
    expect(within(mobileNav).getByRole('link', { name: /work/i })).toBeInTheDocument()
    expect(within(mobileNav).getByRole('link', { name: /about/i })).toBeInTheDocument()
    expect(within(mobileNav).getByRole('link', { name: /contact/i })).toBeInTheDocument()
  })
})