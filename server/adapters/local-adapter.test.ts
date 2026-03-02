import { describe, it, expect, vi } from 'vitest'
import { LocalAdapter } from './local-adapter.js'
import type { LocalPlatform } from '../types.js'

const mockPlatform: LocalPlatform = { id: 'local', name: 'Local', type: 'local' }

describe('LocalAdapter', () => {
  it('parses skills list output', async () => {
    const mockExec = vi.fn().mockResolvedValue(
      JSON.stringify([{ name: 'test-skill', description: 'A test skill', source: 'github', agents: [] }])
    )
    const adapter = new LocalAdapter(mockPlatform, mockExec)
    const items = await adapter.listSkills()
    expect(items[0]?.name).toBe('test-skill')
  })

  it('returns empty array on parse error', async () => {
    const mockExec = vi.fn().mockResolvedValue('not json')
    const adapter = new LocalAdapter(mockPlatform, mockExec)
    const items = await adapter.listSkills()
    expect(items).toEqual([])
  })

  it('calls remove with skill name', async () => {
    const mockExec = vi.fn().mockResolvedValue('')
    const adapter = new LocalAdapter(mockPlatform, mockExec)
    await adapter.removeSkill('my-skill')
    expect(mockExec).toHaveBeenCalledWith(expect.any(String), ['remove', 'my-skill'])
  })
})
