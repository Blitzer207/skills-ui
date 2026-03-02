// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import MarketPage from './market-page.js'

vi.mock('../lib/api-client.js', () => ({
  api: {
    market: {
      list: vi.fn().mockResolvedValue([
        { name: 'cool-skill', description: 'A cool skill', source: 'https://github.com/x/cool-skill', stars: 42 },
      ]),
    },
    skills: {
      list: vi.fn().mockResolvedValue([]),
      install: vi.fn().mockResolvedValue(undefined),
    },
  },
}))

vi.mock('../stores/platform-store.js', () => ({
  usePlatformStore: () => ({ currentPlatformId: 'local' }),
}))

describe('MarketPage', () => {
  it('renders market skills and install action', async () => {
    render(<MarketPage />)
    expect(await screen.findByText(/Install/i)).toBeInTheDocument()
  })
})
