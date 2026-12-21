import { BookmarkIcon, MoonIcon, SunIcon } from './Icons.jsx';

export function Header({ theme, onToggleTheme, savedCount, showSavedOnly, onToggleSaved }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Fieldnotes home">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span className="brand-text">
            <strong>Fieldnotes</strong>
            <span className="brand-sub">Design &amp; Engineering Journal</span>
          </span>
        </a>

        <div className="header-actions">
          <button
            type="button"
            className={`header-btn ${showSavedOnly ? 'is-active' : ''}`}
            onClick={onToggleSaved}
            aria-pressed={showSavedOnly}
          >
            <BookmarkIcon size={15} filled={showSavedOnly} />
            <span>Saved</span>
            {savedCount > 0 && <span className="count-badge">{savedCount}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
