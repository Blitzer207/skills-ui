// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AddPlatformDialog from './add-platform-dialog.js'

vi.mock('../../lib/api-client.js', () => ({
  api: {
    platforms: {
      create: vi.fn().mockResolvedValue({ id: 'test', name: 'Test', type: 'ssh' }),
    },
  },
}))

vi.mock('../../stores/platform-store.js', () => ({
  usePlatformStore: () => ({ addPlatform: vi.fn() }),
}))

describe('AddPlatformDialog', () => {
  it('submits ssh platform form', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<AddPlatformDialog open onClose={onClose} />)

    await user.type(screen.getByLabelText(/Host/i), '10.147.19.133')
    await user.click(screen.getByRole('button', { name: /Save/i }))

    const { api } = await import('../../lib/api-client.js')
    expect(api.platforms.create).toHaveBeenCalled()
  })
})
