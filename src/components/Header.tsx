import { useState } from 'react'

type View = 'dashboard' | 'library'

interface HeaderProps {
  isDark: boolean
  onToggleDark: () => void
  activeView: View
  onViewChange: (view: View) => void
  onRequestNotify: () => void
}

export function Header({
  isDark,
  onToggleDark,
  activeView,
  onViewChange,
  onRequestNotify,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__icon" aria-hidden="true">
          {'\u{1F331}'}
        </span>
        <h1 className="header__title">Greenhouse Dashboard</h1>
      </div>

      <nav className="header__nav">
        <button
          type="button"
          className={`header__tab ${activeView === 'dashboard' ? 'header__tab--active' : ''}`}
          onClick={() => onViewChange('dashboard')}
        >
          Dashboard
        </button>
        <button
          type="button"
          className={`header__tab ${activeView === 'library' ? 'header__tab--active' : ''}`}
          onClick={() => onViewChange('library')}
        >
          Seed Library
        </button>
      </nav>

      <div className="header__actions">
        <button
          type="button"
          className="header__btn"
          onClick={onRequestNotify}
          title="Enable notifications"
          aria-label="Enable notifications"
        >
          {'\u{1F514}'}
        </button>

        <button
          type="button"
          className="header__btn"
          onClick={onToggleDark}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? '\u2600\uFE0F' : '\u{1F319}'}
        </button>

        <div className="header__avatar-wrapper">
          <button
            type="button"
            className="header__avatar"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="User menu"
          >
            <span aria-hidden="true">{'\u{1F33F}'}</span>
          </button>
          {menuOpen && (
            <div className="header__dropdown">
              <span className="header__dropdown-label">Home Gardener</span>
              <span className="header__dropdown-sub">Free Plan</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
