import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders the dashboard title', () => {
    render(<Navbar />)
    expect(screen.getByText('ReactForge Dashboard')).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<Navbar />)
    expect(screen.getByText(/Day 2 Project - Component-Based Architecture/i)).toBeInTheDocument()
  })

  it('has correct background color', () => {
    const { container } = render(<Navbar />)
    const navbar = container.firstChild
    expect(navbar).toHaveStyle({ backgroundColor: '#e7c8ea' })
  })

  it('has centered text alignment', () => {
    const { container } = render(<Navbar />)
    const navbar = container.firstChild
    expect(navbar).toHaveStyle({ textAlign: 'center' })
  })
})
