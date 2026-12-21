import { useEffect } from 'react';
import { CoverArt } from './CoverArt.jsx';
import { ArrowLeftIcon, ArrowRightIcon, BookmarkIcon, ClockIcon, CloseIcon } from './Icons.jsx';
import { formatPostDate } from './PostCard.jsx';

export function PostModal({ post, isSaved, onToggleSave, onClose, prevPost, nextPost, onNavigate }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-post-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-surface">
        <div className="modal-topbar">
          <span className={`category-chip cat-${post.category.toLowerCase()}`}>
            {post.category}
          </span>
          <div className="modal-topbar-actions">
            <button
              type="button"
              className={`header-btn ${isSaved ? 'is-active' : ''}`}
              onClick={() => onToggleSave(post.id)}
              aria-pressed={isSaved}
            >
              <BookmarkIcon size={15} filled={isSaved} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close article reader"
            >
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        <div className="modal-scroll">
          <div className="modal-cover">
            <CoverArt category={post.category} variant={post.coverVariant} title={post.title} />
          </div>

          <div className="modal-article">
            <h2 id="modal-post-title" className="modal-title">{post.title}</h2>
            <p className="modal-excerpt">{post.excerpt}</p>

            <div className="modal-byline">
              <span className="author-avatar" aria-hidden="true">{post.author.initials}</span>
              <div>
                <strong>{post.author.name}</strong>
                <div className="modal-byline-meta">
                  <span>{post.author.role}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="read-time">
                    <ClockIcon size={13} />
                    {post.readTime} min read
                  </span>
                </div>
              </div>
            </div>

            <div className="modal-content">
              {post.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="modal-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag-chip is-static">#{tag}</span>
              ))}
            </div>

            {(prevPost || nextPost) && (
              <nav className="modal-nav" aria-label="Adjacent articles">
                {prevPost ? (
                  <button
                    type="button"
                    className="modal-nav-btn"
                    onClick={() => onNavigate(prevPost)}
                  >
                    <span className="modal-nav-label">
                      <ArrowLeftIcon size={14} />
                      Previous
                    </span>
                    <span className="modal-nav-title">{prevPost.title}</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextPost ? (
                  <button
                    type="button"
                    className="modal-nav-btn is-next"
                    onClick={() => onNavigate(nextPost)}
                  >
                    <span className="modal-nav-label">
                      Next
                      <ArrowRightIcon size={14} />
                    </span>
                    <span className="modal-nav-title">{nextPost.title}</span>
                  </button>
                ) : (
                  <div />
                )}
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
