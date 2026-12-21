import { CloseIcon, RotateIcon, SearchIcon } from './Icons.jsx';

export function SearchFilterBar({
  searchInputRef,
  searchQuery,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  allTags,
  activeTag,
  onTagChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section className="controls-panel" aria-label="Search and filter articles">
      <div className="controls-top-row">
        <div className="search-field">
          <SearchIcon size={17} />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, topic, author, or tag..."
            aria-label="Search blog posts"
          />
          {searchQuery ? (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <CloseIcon size={15} />
            </button>
          ) : (
            <kbd className="search-kbd" aria-hidden="true">/</kbd>
          )}
        </div>

        <div className="select-group">
          <label className="sr-only" htmlFor="tag-filter">Filter by tag</label>
          <select
            id="tag-filter"
            className="control-select"
            value={activeTag}
            onChange={(e) => onTagChange(e.target.value)}
          >
            <option value="All">All tags</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                #{tag}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="sort-posts">Sort articles</label>
          <select
            id="sort-posts"
            className="control-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="shortest">Shortest read</option>
            <option value="longest">Longest read</option>
          </select>
        </div>
      </div>

      <div className="controls-bottom-row">
        <div className="category-pills" role="group" aria-label="Filter by category">
          {categories.map(({ name, count }) => {
            const isActive = activeCategory === name;
            return (
              <button
                key={name}
                type="button"
                className={`pill ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onCategoryChange(name)}
              >
                <span>{name}</span>
                <span className="pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="results-meta">
          <span aria-live="polite">
            Showing <strong>{resultCount}</strong> of {totalCount}{' '}
            {totalCount === 1 ? 'article' : 'articles'}
          </span>
          {hasActiveFilters && (
            <button type="button" className="reset-link" onClick={onResetFilters}>
              <RotateIcon size={14} />
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
