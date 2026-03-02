import { Client } from 'ssh2'
import type { SshPlatform } from '../types.js'

interface SshConnection {
  client: Client
  refCount: number
}

const pool = new Map<string, SshConnection>()

function poolKey(p: SshPlatform) {
  return `${p.username}@${p.host}:${p.port}`
}

export async function getSshClient(platform: SshPlatform): Promise<Client> {
  const key = poolKey(platform)
  const existing = pool.get(key)
  if (existing) {
    existing.refCount++
    return existing.client
  }
  const client = await connect(platform)
  pool.set(key, { client, refCount: 1 })
  client.on('close', () => pool.delete(key))
  return client
}

export function releaseSshClient(platform: SshPlatform) {
  const key = poolKey(platform)
  const conn = pool.get(key)
  if (!conn) return
  conn.refCount--
  if (conn.refCount <= 0) {
    conn.client.end()
    pool.delete(key)
  }
}

function connect(platform: SshPlatform): Promise<Client> {
  return new Promise((resolve, reject) => {
    const client = new Client()
    client.on('ready', () => resolve(client))
    client.on('error', reject)
    client.connect({
      host: platform.host,
      port: platform.port,
      username: platform.username,
      password: platform.password,
    })
  })
}
