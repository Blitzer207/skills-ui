import { useState } from 'react'
import { usePlatformStore } from '../../stores/platform-store.js'
import { api } from '../../lib/api-client.js'
import type { Platform, SshPlatform, LocalPlatform } from '../../../../shared/types.js'

interface Props {
  open: boolean
  onClose: () => void
}

export default function AddPlatformDialog({ open, onClose }: Props) {
  const { addPlatform } = usePlatformStore()
  const [type, setType] = useState<'local' | 'ssh'>('ssh')
  const [name, setName] = useState('')
  const [host, setHost] = useState('')
  const [port, setPort] = useState('22')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  if (!open) return null

  const handleSave = async () => {
    const id = `${type}-${Date.now()}`
    const platform: Platform =
      type === 'local'
        ? ({ id, name, type: 'local' } as LocalPlatform)
        : ({ id, name, type: 'ssh', host, port: Number(port), username, password } as SshPlatform)
    await api.platforms.create(platform)
    addPlatform(platform)
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }}>
      <div style={{
        background: 'rgba(20,20,35,0.95)', backdropFilter: 'blur(20px)',
        borderRadius: '12px', padding: '2rem', width: '400px', border: '1px solid #444',
      }}>
        <h2>添加平台</h2>
        <div style={{ marginTop: '1rem' }}>
          <label>类型</label>
          <select value={type} onChange={(e) => setType(e.target.value as any)} style={{ display: 'block', width: '100%', marginTop: '0.25rem', padding: '0.5rem' }}>
            <option value="local">本地</option>
            <option value="ssh">SSH 远端</option>
          </select>
        </div>
        <div style={{ marginTop: '1rem' }}>
          <label>名称</label>
          <input value={name} onChange={(e) => setName(e.target.value)} style={{ display: 'block', width: '100%', marginTop: '0.25rem', padding: '0.5rem' }} />
        </div>
        {type === 'ssh' && (
          <>
            <div style={{ marginTop: '1rem' }}>
              <label htmlFor="host-input">Host</label>
              <input id="host-input" value={host} onChange={(e) => setHost(e.target.value)} style={{ display: 'block', width: '100%', marginTop: '0.25rem', padding: '0.5rem' }} />
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label htmlFor="port-input">Port</label>
              <input id="port-input" value={port} onChange={(e) => setPort(e.target.value)} style={{ display: 'block', width: '100%', marginTop: '0.25rem', padding: '0.5rem' }} />
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label htmlFor="username-input">Username</label>
              <input id="username-input" value={username} onChange={(e) => setUsername(e.target.value)} style={{ display: 'block', width: '100%', marginTop: '0.25rem', padding: '0.5rem' }} />
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label htmlFor="password-input">Password</label>
              <input id="password-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', width: '100%', marginTop: '0.25rem', padding: '0.5rem' }} />
            </div>
          </>
        )}
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button onClick={onClose}>取消</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  )
}
