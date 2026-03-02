import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import InstalledSkillsPage from './installed-skills-page.js'
import { useSkillsStore } from '../stores/skills-store.js'

// @vitest-environment jsdom
vi.mock('../lib/api-client.js', () => ({
  api: {
    skills: {
      list: vi.fn().mockResolvedValue([
        { name: 'frontend-design', description: 'Frontend design skill', source: 'github', agents: ['claude'] },
      ]),
      remove: vi.fn().mockResolvedValue(undefined),
    },
  },
}))

vi.mock('../stores/platform-store.js', () => ({
  usePlatformStore: () => ({ currentPlatformId: 'local' }),
}))

describe('InstalledSkillsPage', () => {
  it('shows skill cards from store', async () => {
    render(<InstalledSkillsPage />)
    expect(await screen.findByText('frontend-design')).toBeInTheDocument()
  })
})
