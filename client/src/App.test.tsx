// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders top bar with Skills UI title', () => {
    render(<App />)
    expect(screen.getByText('Skills UI')).toBeInTheDocument()
  })

  it('renders side navigation with 已安装 item', () => {
    render(<App />)
    expect(screen.getByText('已安装')).toBeInTheDocument()
  })
})
