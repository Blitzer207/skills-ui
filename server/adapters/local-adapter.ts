import { spawn } from 'node:child_process'
import { writeFile } from 'node:fs/promises'
import type { LocalPlatform, SkillSummary, SkillDetail, UpdateInfo } from '../types.js'
import type { PlatformAdapter } from './platform-adapter.js'

type ExecFn = (cmd: string, args: string[]) => Promise<string>

function defaultExec(cmd: string, args: string[]): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    const proc = spawn(cmd, args, { shell: true })
    proc.stdout.on('data', (d: Buffer) => chunks.push(d))
    proc.stderr.on('data', (d: Buffer) => chunks.push(d))
    proc.on('close', (code) => {
      const out = Buffer.concat(chunks).toString()
      if (code === 0) resolve(out)
      else reject(new Error(out))
    })
  })
}

export class LocalAdapter implements PlatformAdapter {
  private cli: string
  private exec: ExecFn

  constructor(platform: LocalPlatform, execFn?: ExecFn) {
    this.cli = platform.skillsCliPath ?? 'npx skills'
    this.exec = execFn ?? defaultExec
  }

  async listSkills(): Promise<SkillSummary[]> {
    const out = await this.exec(this.cli, ['list', '--json']).catch(() => '[]')
    try { return JSON.parse(out) as SkillSummary[] } catch { return [] }
  }

  async getSkillContent(name: string): Promise<SkillDetail> {
    const out = await this.exec(this.cli, ['show', name, '--json'])
    return JSON.parse(out) as SkillDetail
  }

  async updateSkillContent(name: string, content: string): Promise<void> {
    const detail = await this.getSkillContent(name)
    await writeFile(detail.path, content, 'utf-8')
  }

  async installSkill(source: string, onLog?: (line: string) => void): Promise<void> {
    await this.execStream([source], onLog)
  }

  async removeSkill(name: string): Promise<void> {
    await this.exec(this.cli, ['remove', name])
  }

  async checkUpdates(): Promise<UpdateInfo[]> {
    const out = await this.exec(this.cli, ['check', '--json']).catch(() => '[]')
    try { return JSON.parse(out) as UpdateInfo[] } catch { return [] }
  }

  async updateAll(onLog?: (line: string) => void): Promise<void> {
    await this.execStream(['update', '--all'], onLog)
  }

  private execStream(args: string[], onLog?: (line: string) => void): Promise<void> {
    return new Promise((resolve, reject) => {
      const [cmd, ...rest] = this.cli.split(' ')
      const proc = spawn(cmd!, [...rest, ...args], { shell: true })
      proc.stdout.on('data', (d: Buffer) => onLog?.(d.toString()))
      proc.stderr.on('data', (d: Buffer) => onLog?.(d.toString()))
      proc.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`exit ${code}`))))
    })
  }
}
