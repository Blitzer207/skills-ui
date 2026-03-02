// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import UpdatesPage from './updates-page.js'

vi.mock('../lib/api-client.js', () => ({
  api: {
    updates: {
      check: vi.fn().mockResolvedValue([
        { name: 'old-skill', currentVersion: '1.0.0', latestVersion: '1.1.0', source: 'github' },
      ]),
      updateAll: vi.fn().mockReturnValue('/api/platforms/local/update-all'),
    },
  },
}))

vi.mock('../stores/platform-store.js', () => ({
  usePlatformStore: () => ({ currentPlatformId: 'local' }),
}))

describe('UpdatesPage', () => {
  it('shows update candidates and update all button', async () => {
    render(<UpdatesPage />)
    expect(await screen.findByText(/Update All/i)).toBeInTheDocument()
  })
})
