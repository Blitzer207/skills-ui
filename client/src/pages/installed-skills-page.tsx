import { useEffect, useState } from 'react'
import { usePlatformStore } from '../stores/platform-store.js'
import { useSkillsStore } from '../stores/skills-store.js'
import { api } from '../lib/api-client.js'

export default function InstalledSkillsPage() {
  const { currentPlatformId } = usePlatformStore()
  const { skills, setSkills, loading, setLoading } = useSkillsStore()
  const [selectedSkill, setSelectedSkill] = useState<any | null>(null)

  useEffect(() => {
    if (!currentPlatformId) return
    setLoading(true)
    api.skills.list(currentPlatformId)
      .then(setSkills)
      .finally(() => setLoading(false))
  }, [currentPlatformId, setSkills, setLoading])

  const handleRemove = (name: string) => {
    if (!currentPlatformId) return
    if (!confirm(`确定要卸载 ${name}？`)) return
    api.skills.remove(currentPlatformId, name).then(() => {
      setSkills(skills.filter((s) => s.name !== name))
      setSelectedSkill(null)
    })
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>已安装 Skills</h2>
      {loading && <p>加载中...</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {skills.map((skill) => (
          <div
            key={skill.name}
            onClick={() => setSelectedSkill(skill)}
            style={{
              border: '1px solid #444',
              borderRadius: '8px',
              padding: '1rem',
              cursor: 'pointer',
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <h3>{skill.name}</h3>
            <p style={{ fontSize: '0.9rem', color: '#aaa', marginTop: '0.5rem' }}>{skill.description}</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#888' }}>
              {skill.source} | {skill.agents.join(', ')}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemove(skill.name)
              }}
              style={{ marginTop: '0.5rem', background: '#d33', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
            >
              卸载
            </button>
          </div>
        ))}
      </div>
      {selectedSkill && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '400px',
            height: '100vh',
            background: 'rgba(20,20,30,0.95)',
            backdropFilter: 'blur(20px)',
            padding: '2rem',
            overflowY: 'auto',
            boxShadow: '-4px 0 20px rgba(0,0,0,0.5)',
          }}
        >
          <button onClick={() => setSelectedSkill(null)} style={{ float: 'right' }}>✕</button>
          <h2>{selectedSkill.name}</h2>
          <p style={{ marginTop: '1rem', color: '#ccc' }}>{selectedSkill.description}</p>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#888' }}>
            <strong>Source:</strong> {selectedSkill.source}
          </p>
          <p style={{ fontSize: '0.9rem', color: '#888' }}>
            <strong>Agents:</strong> {selectedSkill.agents.join(', ')}
          </p>
        </div>
      )}
    </div>
  )
}
