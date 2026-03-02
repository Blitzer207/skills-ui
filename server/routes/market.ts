import { Hono } from 'hono'

export const marketRouter = new Hono()

// Fetch skills from GitHub search API
marketRouter.get('/skills', async (c) => {
  const q = c.req.query('q') ?? ''
  try {
    const query = `topic:claude-skill${q ? `+${encodeURIComponent(q)}` : ''}`
    const res = await fetch(
      `https://api.github.com/search/repositories?q=${query}&sort=stars&per_page=30`,
      { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'skills-ui/1.0' } }
    )
    if (!res.ok) throw new Error(`GitHub API ${res.status}`)
    const data = await res.json() as any
    const items = (data.items ?? []).map((r: any) => ({
      name: r.name,
      description: r.description ?? '',
      source: r.html_url,
      stars: r.stargazers_count,
      owner: r.owner?.login,
    }))
    return c.json(items)
  } catch {
    return c.json([])
  }
})
