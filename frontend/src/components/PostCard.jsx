import { Link } from 'react-router-dom';
import { estimateReadTime, formatDate, getInitials } from '../utils/formatDate';

export default function PostCard({ post }) {
  const excerpt =
    post.content.length > 160
      ? `${post.content.slice(0, 160).trim()}...`
      : post.content;

  return (
    <article className="post-card">
      <div className="post-card-meta">
        <span className="post-date">{formatDate(post.createdAt)}</span>
        <span aria-hidden="true">&middot;</span>
        <span className="post-read-time">{estimateReadTime(post.content)}</span>
      </div>

      <h2 className="post-card-title">
        <Link to={`/posts/${post._id}`} className="post-card-link">
          {post.title}
        </Link>
      </h2>

      <p className="post-card-excerpt">{excerpt}</p>

      <div className="post-card-footer">
        <div className="author-chip">
          <span className="author-avatar" aria-hidden="true">
            {getInitials(post.author)}
          </span>
          <span className="author-name">{post.author}</span>
        </div>

        <Link to={`/posts/${post._id}`} className="read-more-link">
          Read article &rarr;
        </Link>
      </div>
    </article>
  );
}
