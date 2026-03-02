import type { Client } from 'ssh2'
import type { SshPlatform, SkillSummary, SkillDetail, UpdateInfo } from '../types.js'
import type { PlatformAdapter } from './platform-adapter.js'

export interface SshClientLike {
  exec(command: string, callback: (err: Error | null, stream: any) => void): void
}

function execSsh(client: SshClientLike, command: string): Promise<string> {
  return new Promise((resolve, reject) => {
    client.exec(command, (err, stream) => {
      if (err) return reject(err)
      const chunks: Buffer[] = []
      stream.on('data', (d: Buffer) => chunks.push(d))
      stream.stderr?.on('data', (d: Buffer) => chunks.push(d))
      stream.on('close', (code: number) => {
        const out = Buffer.concat(chunks).toString()
        if (code === 0) resolve(out)
        else reject(new Error(out))
      })
    })
  })
}

export class SshAdapter implements PlatformAdapter {
  private cli: string

  constructor(
    private platform: SshPlatform,
    private client: SshClientLike
  ) {
    this.cli = platform.skillsCliPath ?? 'npx skills'
  }

  private async run(args: string): Promise<string> {
    return execSsh(this.client, `${this.cli} ${args}`)
  }

  async listSkills(): Promise<SkillSummary[]> {
    const out = await this.run('list --json').catch(() => '[]')
    try { return JSON.parse(out) } catch { return [] }
  }

  async getSkillContent(name: string): Promise<SkillDetail> {
    const out = await this.run(`show ${name} --json`)
    return JSON.parse(out)
  }

  async updateSkillContent(name: string, content: string): Promise<void> {
    const escaped = content.replace(/\\/g, '\\\\').replace(/'/g, "'\\''")
    await this.run(`write ${name} '${escaped}'`)
  }

  async installSkill(source: string, onLog?: (line: string) => void): Promise<void> {
    const out = await this.run(source)
    onLog?.(out)
  }

  async removeSkill(name: string): Promise<void> {
    await this.run(`remove ${name}`)
  }

  async checkUpdates(): Promise<UpdateInfo[]> {
    const out = await this.run('check --json').catch(() => '[]')
    try { return JSON.parse(out) } catch { return [] }
  }

  async updateAll(onLog?: (line: string) => void): Promise<void> {
    const out = await this.run('update --all')
    onLog?.(out)
  }
}
