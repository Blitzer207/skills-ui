// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import EditorPage from './editor-page.js'

vi.mock('../lib/api-client.js', () => ({
  api: {
    skills: {
      list: vi.fn().mockResolvedValue([
        { name: 'my-skill', description: 'My skill', source: 'local', agents: [] },
      ]),
      detail: vi.fn().mockResolvedValue({ name: 'my-skill', content: '# My Skill\n\nContent here', path: '/tmp/my-skill/SKILL.md' }),
      updateContent: vi.fn().mockResolvedValue(undefined),
    },
  },
}))

vi.mock('../stores/platform-store.js', () => ({
  usePlatformStore: () => ({ currentPlatformId: 'local' }),
}))

describe('EditorPage', () => {
  it('loads content and shows save button', async () => {
    render(<EditorPage />)
    expect(await screen.findByText(/Save/i)).toBeInTheDocument()
  })
})
