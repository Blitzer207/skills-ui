import { create } from 'zustand'
import type { SkillSummary } from '../../../shared/types.js'

interface SkillsState {
  skills: SkillSummary[]
  loading: boolean
  error: string | null
  setSkills: (skills: SkillSummary[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useSkillsStore = create<SkillsState>((set) => ({
  skills: [],
  loading: false,
  error: null,
  setSkills: (skills) => set({ skills }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}))
