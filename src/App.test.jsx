import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the ReactForge Dashboard', () => {
    render(<App />)
    expect(screen.getByText(/ReactForge Dashboard/i)).toBeInTheDocument()
  })

  it('renders all three project cards', () => {
    render(<App />)
    expect(screen.getByText('AI ChatBot')).toBeInTheDocument()
    expect(screen.getByText('Portfolio Website')).toBeInTheDocument()
    expect(screen.getByText('Weather App')).toBeInTheDocument()
  })

  it('renders project descriptions', () => {
    render(<App />)
    expect(screen.getByText(/AI-powered chatbot using OpenAI API/i)).toBeInTheDocument()
    expect(screen.getByText(/Personal developer portfolio website/i)).toBeInTheDocument()
    expect(screen.getByText(/Live weather app using public API/i)).toBeInTheDocument()
  })

  it('has correct background color', () => {
    const { container } = render(<App />)
    const appDiv = container.firstChild
    expect(appDiv).toHaveStyle({ backgroundColor: '#000' })
  })
})
