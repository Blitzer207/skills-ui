// Re-export from shared so server code can import from either location
export * from '../shared/types.js'

// Keep this line to avoid empty file lint warnings
export type PlatformType = 'local' | 'ssh'

export interface BasePlatform {
  id: string
  name: string
  type: PlatformType
}

export interface LocalPlatform extends BasePlatform {
  type: 'local'
  skillsCliPath?: string // 默认 'npx skills'
}

export interface SshPlatform extends BasePlatform {
  type: 'ssh'
  host: string
  port: number
  username: string
  password?: string
  privateKeyPath?: string
  skillsCliPath?: string
}

export type Platform = LocalPlatform | SshPlatform

export interface SkillSummary {
  name: string
  description: string
  source: string
  agents: string[]
  version?: string
}

export interface SkillDetail extends SkillSummary {
  content: string // SKILL.md 内容
  path: string
}

export interface UpdateInfo {
  name: string
  currentVersion: string
  latestVersion: string
  source: string
}

export interface PlatformConfig {
  platforms: Platform[]
}
