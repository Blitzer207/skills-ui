import { useState } from 'react'
import './styles.css'
import { TopBar } from './components/layout/top-bar'
import { SideNav } from './components/layout/side-nav'
import { useUiStore } from './stores/ui-store'
import InstalledSkillsPage from './pages/installed-skills-page'
import MarketPage from './pages/market-page'
import EditorPage from './pages/editor-page'
import UpdatesPage from './pages/updates-page'
import AddPlatformDialog from './components/platforms/add-platform-dialog'

export default function App() {
  const { currentPage } = useUiStore()
  const [showAddPlatform, setShowAddPlatform] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case 'installed': return <InstalledSkillsPage />
      case 'market': return <MarketPage />
      case 'editor': return <EditorPage />
      case 'updates': return <UpdatesPage />
    }
  }

  return (
    <div className="app-shell">
      <TopBar onAddPlatform={() => setShowAddPlatform(true)} />
      <SideNav />
      <main className="main-content">
        {renderPage()}
      </main>
      <AddPlatformDialog open={showAddPlatform} onClose={() => setShowAddPlatform(false)} />
    </div>
  )
}
