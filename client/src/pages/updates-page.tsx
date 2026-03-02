import { useEffect, useState } from 'react'
import { usePlatformStore } from '../stores/platform-store.js'
import { api } from '../lib/api-client.js'

export default function UpdatesPage() {
  const { currentPlatformId } = usePlatformStore()
  const [updates, setUpdates] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!currentPlatformId) return
    setLoading(true)
    api.updates.check(currentPlatformId)
      .then(setUpdates)
      .finally(() => setLoading(false))
  }, [currentPlatformId])

  const handleUpdateAll = () => {
    if (!currentPlatformId) return
    const url = api.updates.updateAll(currentPlatformId)
    const es = new EventSource(url)
    es.onmessage = (e) => {
      console.log(e.data)
      if (e.data === '[DONE]') es.close()
    }
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>更新管理</h2>
      {loading && <p>检查更新中...</p>}
      {updates.length === 0 && !loading && <p>所有 skills 都是最新版本</p>}
      {updates.length > 0 && (
        <>
          <button onClick={handleUpdateAll}>Update All</button>
          <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #ccc' }}>Name</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #ccc' }}>Current</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #ccc' }}>Latest</th>
              </tr>
            </thead>
            <tbody>
              {updates.map((u) => (
                <tr key={u.name}>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>{u.name}</td>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>{u.currentVersion}</td>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>{u.latestVersion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  )
}
