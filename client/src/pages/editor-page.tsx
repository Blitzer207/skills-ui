import { useEffect, useState } from 'react'
import { usePlatformStore } from '../stores/platform-store.js'
import { api } from '../lib/api-client.js'

export default function EditorPage() {
  const { currentPlatformId } = usePlatformStore()
  const [skills, setSkills] = useState<any[]>([])
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!currentPlatformId) return
    api.skills.list(currentPlatformId).then(setSkills)
  }, [currentPlatformId])

  useEffect(() => {
    if (!currentPlatformId || !selectedSkill) return
    setLoading(true)
    api.skills.detail(currentPlatformId, selectedSkill)
      .then((detail) => setContent(detail.content))
      .finally(() => setLoading(false))
  }, [currentPlatformId, selectedSkill])

  const handleSave = () => {
    if (!currentPlatformId || !selectedSkill) return
    api.skills.updateContent(currentPlatformId, selectedSkill, content).then(() => {
      alert('保存成功')
    })
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 56px)' }}>
      <div style={{ width: '200px', borderRight: '1px solid #333', padding: '1rem', overflowY: 'auto' }}>
        <h3>Skills</h3>
        {skills.map((s) => (
          <div
            key={s.name}
            onClick={() => setSelectedSkill(s.name)}
            style={{
              padding: '0.5rem',
              cursor: 'pointer',
              background: selectedSkill === s.name ? 'rgba(255,255,255,0.1)' : 'transparent',
              borderRadius: '4px',
              marginBottom: '0.25rem',
            }}
          >
            {s.name}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <button onClick={handleSave} disabled={!selectedSkill}>Save</button>
        </div>
        {loading && <p>加载中...</p>}
        {!loading && selectedSkill && (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              flex: 1,
              fontFamily: 'monospace',
              fontSize: '14px',
              padding: '1rem',
              background: 'rgba(0,0,0,0.3)',
              color: '#fff',
              border: '1px solid #444',
              borderRadius: '4px',
            }}
          />
        )}
      </div>
    </div>
  )
}
