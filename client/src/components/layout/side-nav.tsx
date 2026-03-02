import { useUiStore } from '../../stores/ui-store'

type Page = 'installed' | 'market' | 'editor' | 'updates'

const navItems: { label: string; page: Page }[] = [
  { label: '已安装', page: 'installed' },
  { label: '发现市场', page: 'market' },
  { label: '编辑器', page: 'editor' },
  { label: '更新管理', page: 'updates' },
]

export function SideNav() {
  const { currentPage, setCurrentPage } = useUiStore()

  return (
    <aside className="side-nav">
      {navItems.map(({ label, page }) => (
        <div
          key={page}
          className={`side-nav__item${currentPage === page ? ' side-nav__item--active' : ''}`}
          onClick={() => setCurrentPage(page)}
          role="button"
          tabIndex={0}
        >
          {label}
        </div>
      ))}
    </aside>
  )
}
