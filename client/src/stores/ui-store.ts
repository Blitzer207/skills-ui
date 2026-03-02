import { create } from 'zustand'

type Page = 'installed' | 'market' | 'editor' | 'updates'

interface UiState {
  currentPage: Page
  sidebarOpen: boolean
  setCurrentPage: (page: Page) => void
  setSidebarOpen: (open: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  currentPage: 'installed',
  sidebarOpen: true,
  setCurrentPage: (page) => set({ currentPage: page }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}))
