import { readFile, writeFile, mkdir, rename } from 'node:fs/promises'
import { join } from 'node:path'
import { homedir } from 'node:os'
import type { PlatformConfig } from '../types.js'

const CONFIG_DIR = join(homedir(), '.skills-ui')
const CONFIG_FILE = join(CONFIG_DIR, 'config.json')

export async function loadPlatformConfig(): Promise<PlatformConfig> {
  try {
    const raw = await readFile(CONFIG_FILE, 'utf-8')
    return JSON.parse(raw) as PlatformConfig
  } catch {
    return { platforms: [] }
  }
}

export async function savePlatformConfig(config: PlatformConfig): Promise<void> {
  await mkdir(CONFIG_DIR, { recursive: true })
  const tmp = CONFIG_FILE + '.tmp'
  await writeFile(tmp, JSON.stringify(config, null, 2), 'utf-8')
  await rename(tmp, CONFIG_FILE)
}
