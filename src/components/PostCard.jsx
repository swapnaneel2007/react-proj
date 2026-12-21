import { CoverArt } from './CoverArt.jsx';
import { ArrowRightIcon, BookmarkIcon, ClockIcon } from './Icons.jsx';

export function formatPostDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function PostCard({
  post,
  featured = false,
  isSaved,
  onToggleSave,
  onSelectPost,
  onSelectTag,
  activeTag,
}) {
  return (
    <article className={`post-card ${featured ? 'is-featured' : ''}`}>
      <button
        type="button"
        className="post-cover-btn"
        onClick={() => onSelectPost(post)}
        aria-label={`Read article: ${post.title}`}
      >
        <CoverArt category={post.category} variant={post.coverVariant} title={post.title} />
        {featured && <span className="featured-label">Featured Essay</span>}
      </button>

      <div className="post-body">
        <div className="post-meta-top">
          <span className={`category-chip cat-${post.category.toLowerCase()}`}>
            {post.category}
          </span>
          <span className="meta-dot" aria-hidden="true">·</span>
          <span className="read-time">
            <ClockIcon size={13} />
            {post.readTime} min read
          </span>
          <button
            type="button"
            className={`bookmark-btn ${isSaved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(post.id)}
            aria-label={isSaved ? `Remove ${post.title} from saved` : `Save ${post.title}`}
            aria-pressed={isSaved}
            title={isSaved ? 'Saved' : 'Save for later'}
          >
            <BookmarkIcon size={16} filled={isSaved} />
          </button>
        </div>

        <h2 className="post-title">
          <button type="button" className="title-link" onClick={() => onSelectPost(post)}>
            {post.title}
          </button>
        </h2>

        <p className="post-excerpt">{post.excerpt}</p>

        <div className="post-tags" aria-label="Article tags">
          {post.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`tag-chip ${activeTag === tag ? 'is-active' : ''}`}
              onClick={() => onSelectTag(activeTag === tag ? 'All' : tag)}
              aria-pressed={activeTag === tag}
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="post-footer">
          <div className="author-info">
            <span className="author-avatar" aria-hidden="true">{post.author.initials}</span>
            <div className="author-details">
              <span className="author-name">{post.author.name}</span>
              <time dateTime={post.date} className="post-date">{formatPostDate(post.date)}</time>
            </div>
          </div>

          <button
            type="button"
            className="read-more-btn"
            onClick={() => onSelectPost(post)}
          >
            <span>Read</span>
            <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
