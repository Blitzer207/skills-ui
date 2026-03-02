import type { SkillSummary, SkillDetail, UpdateInfo } from '../types.js'

export interface PlatformAdapter {
  listSkills(): Promise<SkillSummary[]>
  getSkillContent(name: string): Promise<SkillDetail>
  updateSkillContent(name: string, content: string): Promise<void>
  installSkill(source: string, onLog?: (line: string) => void): Promise<void>
  removeSkill(name: string): Promise<void>
  checkUpdates(): Promise<UpdateInfo[]>
  updateAll(onLog?: (line: string) => void): Promise<void>
}
