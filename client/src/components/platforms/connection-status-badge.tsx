import { useEffect, useState } from 'react'
import { api } from '../../lib/api-client.js'

interface Props {
  platformId: string
}

type Status = 'checking' | 'online' | 'offline'

export default function ConnectionStatusBadge({ platformId }: Props) {
  const [status, setStatus] = useState<Status>('checking')

  useEffect(() => {
    api.platforms.testConnection(platformId)
      .then((r) => setStatus(r.ok ? 'online' : 'offline'))
      .catch(() => setStatus('offline'))
  }, [platformId])

  const color = status === 'online' ? '#4caf50' : status === 'offline' ? '#f44336' : '#ff9800'
  const label = status === 'online' ? '在线' : status === 'offline' ? '离线' : '检测中'

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px',
      background: `${color}22`, color,
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color }} />
      {label}
    </span>
  )
}
