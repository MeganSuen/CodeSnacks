export type AppView = 'study' | 'library' | 'records'

interface AppNavigationProps {
  activeView: AppView
  onChange: (view: AppView) => void
}

const items: Array<{ id: AppView; label: string }> = [
  { id: 'study', label: '学习' },
  { id: 'library', label: '卡片库' },
  { id: 'records', label: '记录' },
]

function NavigationIcon({ view }: { view: AppView }) {
  if (view === 'study') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <rect height="16" rx="3" width="15" x="4.5" y="4" />
        <path d="m9.5 9-2 3 2 3M14.5 9l2 3-2 3" />
      </svg>
    )
  }

  if (view === 'library') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H11v16H7.5A2.5 2.5 0 0 0 5 21.5v-16ZM19 5.5A2.5 2.5 0 0 0 16.5 3H13v16h3.5a2.5 2.5 0 0 1 2.5 2.5v-16Z" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M6 4h12v16H6z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  )
}

export function AppNavigation({ activeView, onChange }: AppNavigationProps) {
  return (
    <nav aria-label="主要页面" className="app-navigation">
      {items.map((item) => (
        <button
          aria-current={activeView === item.id ? 'page' : undefined}
          className={activeView === item.id ? 'is-active' : undefined}
          key={item.id}
          onClick={() => onChange(item.id)}
          type="button"
        >
          <NavigationIcon view={item.id} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
