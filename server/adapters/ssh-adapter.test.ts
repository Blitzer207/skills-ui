import { describe, it, expect, vi } from 'vitest'
import { SshAdapter } from './ssh-adapter.js'
import type { SshPlatform } from '../types.js'

const mockPlatform: SshPlatform = {
  id: 'remote',
  name: 'Remote',
  type: 'ssh',
  host: '10.0.0.1',
  port: 22,
  username: 'user',
}

function makeMockClient(output = '[]', exitCode = 0) {
  return {
    exec: vi.fn((cmd: string, cb: (err: null, stream: any) => void) => {
      const stream = {
        on: vi.fn((event: string, handler: (data?: any) => void) => {
          if (event === 'data') handler(Buffer.from(output))
          if (event === 'close') handler(exitCode)
          return stream
        }),
        stderr: { on: vi.fn() },
      }
      cb(null, stream)
    }),
  }
}

describe('SshAdapter', () => {
  it('builds remote command for skills list', async () => {
    const mockClient = makeMockClient('[]')
    const adapter = new SshAdapter(mockPlatform, mockClient)
    await adapter.listSkills()
    expect(mockClient.exec).toHaveBeenCalledWith(
      expect.stringContaining('npx skills list'),
      expect.any(Function)
    )
  })

  it('returns empty array on parse error', async () => {
    const mockClient = makeMockClient('not json')
    const adapter = new SshAdapter(mockPlatform, mockClient)
    const items = await adapter.listSkills()
    expect(items).toEqual([])
  })

  it('calls remove with correct command', async () => {
    const mockClient = makeMockClient('')
    const adapter = new SshAdapter(mockPlatform, mockClient)
    await adapter.removeSkill('my-skill')
    expect(mockClient.exec).toHaveBeenCalledWith(
      expect.stringContaining('remove my-skill'),
      expect.any(Function)
    )
  })
})
