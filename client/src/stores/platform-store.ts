import { create } from 'zustand'
import type { Platform } from '../../../shared/types.js'

interface PlatformState {
  platforms: Platform[]
  currentPlatformId: string | null
  setPlatforms: (platforms: Platform[]) => void
  setCurrentPlatform: (id: string) => void
  addPlatform: (platform: Platform) => void
  removePlatform: (id: string) => void
}

export const usePlatformStore = create<PlatformState>((set) => ({
  platforms: [],
  currentPlatformId: null,
  setPlatforms: (platforms) => set({ platforms }),
  setCurrentPlatform: (id) => set({ currentPlatformId: id }),
  addPlatform: (platform) =>
    set((state) => ({ platforms: [...state.platforms, platform] })),
  removePlatform: (id) =>
    set((state) => ({ platforms: state.platforms.filter((p) => p.id !== id) })),
}))
