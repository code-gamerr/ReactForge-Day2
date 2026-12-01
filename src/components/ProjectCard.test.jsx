import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectCard from './ProjectCard'

describe('ProjectCard', () => {
  const mockProps = {
    title: 'Test Project',
    description: 'This is a test project description'
  }

  it('renders project title', () => {
    render(<ProjectCard {...mockProps} />)
    expect(screen.getByText('Test Project')).toBeInTheDocument()
  })

  it('renders project description', () => {
    render(<ProjectCard {...mockProps} />)
    expect(screen.getByText('This is a test project description')).toBeInTheDocument()
  })

  it('has correct background color', () => {
    const { container } = render(<ProjectCard {...mockProps} />)
    const card = container.firstChild
    expect(card).toHaveStyle({ backgroundColor: '#4624af' })
  })

  it('displays correct text color', () => {
    const { container } = render(<ProjectCard {...mockProps} />)
    const card = container.firstChild
    expect(card).toHaveStyle({ color: 'rgb(255, 255, 255)' })
  })

  it('renders with different props', () => {
    const differentProps = {
      title: 'Another Project',
      description: 'Different description'
    }
    render(<ProjectCard {...differentProps} />)
    expect(screen.getByText('Another Project')).toBeInTheDocument()
    expect(screen.getByText('Different description')).toBeInTheDocument()
  })
})
