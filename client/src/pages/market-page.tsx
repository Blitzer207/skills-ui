import { useEffect, useState } from 'react'
import { usePlatformStore } from '../stores/platform-store.js'
import { api } from '../lib/api-client.js'

export default function MarketPage() {
  const { currentPlatformId } = usePlatformStore()
  const [marketSkills, setMarketSkills] = useState<any[]>([])
  const [installed, setInstalled] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      api.market.list(),
      currentPlatformId ? api.skills.list(currentPlatformId) : Promise.resolve([]),
    ])
      .then(([market, skills]) => {
        setMarketSkills(market)
        setInstalled(new Set(skills.map((s: any) => s.name)))
      })
      .finally(() => setLoading(false))
  }, [currentPlatformId])

  const handleInstall = (source: string) => {
    if (!currentPlatformId) return
    api.skills.install(currentPlatformId, source).then(() => {
      alert('安装成功')
    })
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>发现市场</h2>
      {loading && <p>加载中...</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {marketSkills.map((skill) => (
          <div key={skill.source} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
            <h3>{skill.name}</h3>
            <p style={{ fontSize: '0.9rem', color: '#aaa' }}>{skill.description}</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>⭐ {skill.stars} | {skill.owner}</p>
            {installed.has(skill.name) ? (
              <button disabled style={{ marginTop: '0.5rem', opacity: 0.5 }}>已安装</button>
            ) : (
              <button onClick={() => handleInstall(skill.source)} style={{ marginTop: '0.5rem' }}>Install</button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
