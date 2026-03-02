import { Hono } from 'hono'
import { loadPlatformConfig, savePlatformConfig } from '../config/platform-config.js'
import { LocalAdapter } from '../adapters/local-adapter.js'
import { SshAdapter } from '../adapters/ssh-adapter.js'
import { getSshClient } from '../services/ssh-client.js'
import type { Platform } from '../types.js'

export const platformsRouter = new Hono()

platformsRouter.get('/', async (c) => {
  const cfg = await loadPlatformConfig()
  return c.json(cfg.platforms)
})

platformsRouter.post('/', async (c) => {
  const platform = await c.req.json<Platform>()
  const cfg = await loadPlatformConfig()
  cfg.platforms.push(platform)
  await savePlatformConfig(cfg)
  return c.json(platform, 201)
})

platformsRouter.delete('/:id', async (c) => {
  const id = c.req.param('id')
  const cfg = await loadPlatformConfig()
  cfg.platforms = cfg.platforms.filter((p) => p.id !== id)
  await savePlatformConfig(cfg)
  return c.json({ ok: true })
})

platformsRouter.get('/:id/test', async (c) => {
  const id = c.req.param('id')
  const cfg = await loadPlatformConfig()
  const platform = cfg.platforms.find((p) => p.id === id)
  if (!platform) return c.json({ error: 'not found' }, 404)
  try {
    if (platform.type === 'ssh') {
      await getSshClient(platform)
    }
    return c.json({ ok: true })
  } catch (e: any) {
    return c.json({ ok: false, error: e.message }, 200)
  }
})
