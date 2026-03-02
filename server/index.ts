import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { cors } from 'hono/cors'
import { platformsRouter } from './routes/platforms.js'
import { skillsRouter } from './routes/skills.js'
import { marketRouter } from './routes/market.js'

const app = new Hono()

app.use('*', cors())
app.get('/api/health', (c) => c.json({ status: 'ok' }))
app.route('/api/platforms', platformsRouter)
app.route('/api/platforms', skillsRouter)
app.route('/api/market', marketRouter)

app.use('/*', serveStatic({ root: './client/dist' }))

const PORT = Number(process.env.PORT) || 7420

serve({ fetch: app.fetch, port: PORT }, () => {
  console.log(`Skills UI server running at http://localhost:${PORT}`)
})

export { app }
