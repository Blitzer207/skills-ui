import { describe, it, expect } from 'vitest'
import { usePlatformStore } from './platform-store.js'

describe('platform store', () => {
  it('switches current platform', () => {
    const store = usePlatformStore.getState()
    store.setCurrentPlatform('wsl-ubuntu')
    expect(usePlatformStore.getState().currentPlatformId).toBe('wsl-ubuntu')
  })

  it('adds platform', () => {
    const store = usePlatformStore.getState()
    store.setPlatforms([])
    store.addPlatform({ id: 'test', name: 'Test', type: 'local' })
    expect(usePlatformStore.getState().platforms).toHaveLength(1)
  })

  it('removes platform', () => {
    const store = usePlatformStore.getState()
    store.setPlatforms([{ id: 'test', name: 'Test', type: 'local' }])
    store.removePlatform('test')
    expect(usePlatformStore.getState().platforms).toHaveLength(0)
  })
})
