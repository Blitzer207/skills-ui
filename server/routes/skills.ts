import { Hono } from 'hono'
import { streamSSE } from 'hono/streaming'
import { loadPlatformConfig } from '../config/platform-config.js'
import { LocalAdapter } from '../adapters/local-adapter.js'
import { SshAdapter } from '../adapters/ssh-adapter.js'
import { getSshClient } from '../services/ssh-client.js'
import type { Platform } from '../types.js'
import type { PlatformAdapter } from '../adapters/platform-adapter.js'

export const skillsRouter = new Hono()

async function getAdapter(platformId: string): Promise<PlatformAdapter | null> {
  const cfg = await loadPlatformConfig()
  const platform = cfg.platforms.find((p) => p.id === platformId)
  if (!platform) return null
  if (platform.type === 'local') return new LocalAdapter(platform)
  const client = await getSshClient(platform)
  return new SshAdapter(platform, client as any)
}

skillsRouter.get('/:platformId/skills', async (c) => {
  const adapter = await getAdapter(c.req.param('platformId'))
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  const skills = await adapter.listSkills()
  return c.json(skills)
})

skillsRouter.get('/:platformId/skills/:name', async (c) => {
  const adapter = await getAdapter(c.req.param('platformId'))
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  const detail = await adapter.getSkillContent(c.req.param('name'))
  return c.json(detail)
})

skillsRouter.put('/:platformId/skills/:name', async (c) => {
  const adapter = await getAdapter(c.req.param('platformId'))
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  const { content } = await c.req.json<{ content: string }>()
  await adapter.updateSkillContent(c.req.param('name'), content)
  return c.json({ ok: true })
})

skillsRouter.post('/:platformId/skills', async (c) => {
  const platformId = c.req.param('platformId')
  const { source } = await c.req.json<{ source: string }>()
  const adapter = await getAdapter(platformId)
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  return streamSSE(c, async (stream) => {
    await adapter.installSkill(source, (line) => {
      stream.writeSSE({ data: line })
    })
    await stream.writeSSE({ data: '[DONE]' })
  })
})

skillsRouter.delete('/:platformId/skills/:name', async (c) => {
  const adapter = await getAdapter(c.req.param('platformId'))
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  await adapter.removeSkill(c.req.param('name'))
  return c.json({ ok: true })
})

skillsRouter.get('/:platformId/check-updates', async (c) => {
  const adapter = await getAdapter(c.req.param('platformId'))
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  const updates = await adapter.checkUpdates()
  return c.json(updates)
})

skillsRouter.post('/:platformId/update-all', async (c) => {
  const platformId = c.req.param('platformId')
  const adapter = await getAdapter(platformId)
  if (!adapter) return c.json({ error: 'platform not found' }, 404)
  return streamSSE(c, async (stream) => {
    await adapter.updateAll((line) => {
      stream.writeSSE({ data: line })
    })
    await stream.writeSSE({ data: '[DONE]' })
  })
})
