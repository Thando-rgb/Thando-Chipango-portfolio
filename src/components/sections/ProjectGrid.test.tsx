import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ProjectGrid from './ProjectGrid'

describe('ProjectGrid (index mode)', () => {
  it('shows all projects with the All work filter active', () => {
    render(<ProjectGrid mode="index" />)
    expect(screen.getByRole('button', { name: /all work/i })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { level: 3, name: 'Network Intrusion Detection' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'NexaCode' })).toBeInTheDocument()
    expect(screen.getByText(/showing 5\s+projects/i)).toBeInTheDocument()
  })

  it('filters projects when a category button is pressed', async () => {
    render(<ProjectGrid mode="index" />)
    const cybersecurity = screen.getByRole('button', { name: /cybersecurity/i })
    fireEvent.click(cybersecurity)

    expect(cybersecurity).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /all work/i })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('heading', { level: 3, name: 'Network Intrusion Detection' })).toBeInTheDocument()
    expect(screen.getByText(/showing 1 cybersecurity projects/i)).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.queryByRole('heading', { level: 3, name: 'NexaCode' })).not.toBeInTheDocument()
    })
  })

  it('links each project card to its case-study page', () => {
    render(<ProjectGrid mode="index" />)
    expect(screen.getByRole('link', { name: 'Explore Network Intrusion Detection' })).toHaveAttribute(
      'href',
      '/work/network-intrusion-detection/',
    )
    expect(screen.getByRole('link', { name: 'NexaCode' })).toHaveAttribute('href', '/work/nexacode/')
  })

  it('renders per-category counts in the filter badges', () => {
    render(<ProjectGrid mode="index" />)
    expect(screen.getByRole('button', { name: 'All work 05' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Web development 03' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cybersecurity 01' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Data Science 01' })).toBeInTheDocument()
  })
})

describe('ProjectGrid (featured mode)', () => {
  it('shows a subset without filters', () => {
    render(<ProjectGrid mode="featured" />)
    expect(screen.queryByRole('button', { name: /all work/i })).not.toBeInTheDocument()
  })

  it('calls onProject instead of navigating when a card is clicked', () => {
    const onProject = vi.fn()
    render(<ProjectGrid mode="featured" onProject={onProject} />)
    fireEvent.click(screen.getByRole('link', { name: 'Explore Network Intrusion Detection' }))
    expect(onProject).toHaveBeenCalledWith(expect.objectContaining({ id: 'network-intrusion-detection' }))
  })
})