import { PlatformTabs } from './platform-tabs'

interface Props {
  onAddPlatform?: () => void
}

export function TopBar({ onAddPlatform }: Props) {
  return (
    <header className="top-bar glass">
      <span className="top-bar__title">Skills UI</span>
      <PlatformTabs />
      {onAddPlatform && (
        <button onClick={onAddPlatform} style={{ marginLeft: 'auto', padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}>
          + 添加平台
        </button>
      )}
    </header>
  )
}
