import { useEffect, useMemo, useRef, useState } from 'react';
import postsData from './data/posts.json';
import { EmptyState } from './components/EmptyState.jsx';
import { Header } from './components/Header.jsx';
import { PostCard } from './components/PostCard.jsx';
import { PostModal } from './components/PostModal.jsx';
import { SearchFilterBar } from './components/SearchFilterBar.jsx';

function readInitialTheme() {
  try {
    const stored = window.localStorage.getItem('fieldnotes-theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function readInitialSavedIds() {
  try {
    const raw = window.localStorage.getItem('fieldnotes-saved');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [savedIds, setSavedIds] = useState(readInitialSavedIds);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTag, setActiveTag] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const searchInputRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('fieldnotes-theme', theme);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem('fieldnotes-saved', JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [savedIds]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '/' || selectedPost) return;
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPost]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const basePosts = useMemo(
    () => (showSavedOnly ? postsData.filter((p) => savedSet.has(p.id)) : postsData),
    [showSavedOnly, savedSet]
  );

  const categories = useMemo(() => {
    const counts = new Map();
    for (const post of postsData) {
      if (!counts.has(post.category)) counts.set(post.category, 0);
    }
    for (const post of basePosts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return [
      { name: 'All', count: basePosts.length },
      ...Array.from(counts.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, count]) => ({ name, count })),
    ];
  }, [basePosts]);

  const allTags = useMemo(() => {
    const set = new Set();
    for (const post of postsData) {
      for (const tag of post.tags) set.add(tag);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = basePosts.filter((post) => {
      if (activeCategory !== 'All' && post.category !== activeCategory) return false;
      if (activeTag !== 'All' && !post.tags.includes(activeTag)) return false;

      if (!query) return true;
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        post.author.name,
        ...post.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'oldest') return a.date.localeCompare(b.date);
      if (sortBy === 'shortest') return a.readTime - b.readTime || b.date.localeCompare(a.date);
      if (sortBy === 'longest') return b.readTime - a.readTime || b.date.localeCompare(a.date);
      return b.date.localeCompare(a.date);
    });
  }, [basePosts, activeCategory, activeTag, searchQuery, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    activeCategory !== 'All' ||
    activeTag !== 'All' ||
    showSavedOnly;

  const showFeaturedLayout = !hasActiveFilters && sortBy === 'newest' && filteredPosts.length > 0;
  const featuredPost = showFeaturedLayout
    ? filteredPosts.find((p) => p.featured) ?? filteredPosts[0]
    : null;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  const handleToggleSave = (postId) => {
    setSavedIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveTag('All');
    setSortBy('newest');
    setShowSavedOnly(false);
  };

  const activeModalIndex = selectedPost
    ? filteredPosts.findIndex((p) => p.id === selectedPost.id)
    : -1;
  const prevPost = activeModalIndex > 0 ? filteredPosts[activeModalIndex - 1] : null;
  const nextPost =
    activeModalIndex >= 0 && activeModalIndex < filteredPosts.length - 1
      ? filteredPosts[activeModalIndex + 1]
      : null;

  return (
    <div id="top" className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSaved={() => setShowSavedOnly((prev) => !prev)}
      />

      <main className="container main-content">
        <section className="hero-intro">
          <p className="eyebrow">
            {showSavedOnly ? 'Reading list' : 'Latest essays & guides'}
          </p>
          <h1>
            {showSavedOnly
              ? 'Your saved articles'
              : 'Notes on calm interfaces, frontend craft, and the modern web.'}
          </h1>
          <p className="hero-copy">
            {showSavedOnly
              ? 'Bookmarks are stored locally in your browser so you can pick up where you left off.'
              : `A curated collection of ${postsData.length} articles loaded directly from JSON—search by topic, filter by category or tag, and open any post to read in full.`}
          </p>
        </section>

        <SearchFilterBar
          searchInputRef={searchInputRef}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          allTags={allTags}
          activeTag={activeTag}
          onTagChange={setActiveTag}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredPosts.length}
          totalCount={basePosts.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        {filteredPosts.length === 0 ? (
          <EmptyState showSavedOnly={showSavedOnly} onResetFilters={handleResetFilters} />
        ) : (
          <div className="posts-layout">
            {featuredPost && (
              <PostCard
                post={featuredPost}
                featured
                isSaved={savedSet.has(featuredPost.id)}
                onToggleSave={handleToggleSave}
                onSelectPost={setSelectedPost}
                onSelectTag={setActiveTag}
                activeTag={activeTag}
              />
            )}

            {gridPosts.length > 0 && (
              <section className="posts-grid" aria-label="Blog posts">
                {gridPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    isSaved={savedSet.has(post.id)}
                    onToggleSave={handleToggleSave}
                    onSelectPost={setSelectedPost}
                    onSelectTag={setActiveTag}
                    activeTag={activeTag}
                  />
                ))}
              </section>
            )}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <strong>Fieldnotes</strong> · Built with React &amp; Vite using a local JSON feed.
          </p>
          <p className="footer-hint">Press <kbd>/</kbd> to search · <kbd>Esc</kbd> to close reader</p>
        </div>
      </footer>

      {selectedPost && (
        <PostModal
          post={selectedPost}
          isSaved={savedSet.has(selectedPost.id)}
          onToggleSave={handleToggleSave}
          onClose={() => setSelectedPost(null)}
          prevPost={prevPost}
          nextPost={nextPost}
          onNavigate={setSelectedPost}
        />
      )}
    </div>
  );
}
