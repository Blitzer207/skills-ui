import { describe, it, expect, afterEach } from 'vitest'
import { loadPlatformConfig, savePlatformConfig } from './platform-config.js'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { homedir } from 'node:os'

const CONFIG_DIR = join(homedir(), '.skills-ui')

describe('platform config', () => {
  afterEach(async () => {
    await rm(CONFIG_DIR, { recursive: true, force: true })
  })

  it('loads default config when file missing', async () => {
    const cfg = await loadPlatformConfig()
    expect(cfg.platforms).toEqual([])
  })

  it('saves and reloads config', async () => {
    const cfg = {
      platforms: [{ id: 'local', name: 'Local', type: 'local' as const }],
    }
    await savePlatformConfig(cfg)
    const loaded = await loadPlatformConfig()
    expect(loaded.platforms[0]?.id).toBe('local')
  })
})
