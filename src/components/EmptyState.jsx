import { RotateIcon, SearchIcon } from './Icons.jsx';

export function EmptyState({ showSavedOnly, onResetFilters }) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        <SearchIcon size={24} />
      </div>
      <h2>{showSavedOnly ? 'No saved articles match' : 'No matching articles found'}</h2>
      <p>
        {showSavedOnly
          ? 'Try clearing your search or bookmark a few essays from the main feed.'
          : 'Try a different keyword, switch categories, or reset all active filters.'}
      </p>
      <button type="button" className="primary-btn" onClick={onResetFilters}>
        <RotateIcon size={15} />
        Show all articles
      </button>
    </div>
  );
}
