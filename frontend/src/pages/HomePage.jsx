import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchPosts, postKeys } from '../api/posts';
import { getErrorMessage } from '../api/client';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: posts = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: postKeys.all,
    queryFn: fetchPosts,
  });

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;

    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  return (
    <div className="container page-content">
      <section className="hero">
        <span className="hero-badge">MERN Editorial</span>
        <h1 className="hero-title">Stories, ideas, and engineering notes.</h1>
        <p className="hero-subtitle">
          A full-stack blog platform powered by MongoDB, Express, React, Node.js,
          and TanStack Query.
        </p>
        <div className="hero-actions">
          <Link to="/posts/new" className="btn btn-primary">
            Write a New Post
          </Link>
        </div>
      </section>

      <section className="posts-section" aria-label="Blog posts">
        <div className="section-toolbar">
          <div className="section-heading-group">
            <h2 className="section-heading">Latest Articles</h2>
            {!isLoading && !isError && (
              <span className="post-count-pill">
                {filteredPosts.length}{' '}
                {filteredPosts.length === 1 ? 'post' : 'posts'}
              </span>
            )}
          </div>

          {posts.length > 0 && (
            <div className="search-box">
              <label htmlFor="post-search" className="sr-only">
                Search posts
              </label>
              <input
                id="post-search"
                type="search"
                className="search-input"
                placeholder="Search by title, author, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
        </div>

        {isLoading && <LoadingSpinner label="Fetching latest blog posts..." />}

        {isError && (
          <ErrorMessage
            title="Unable to load blog posts"
            message={getErrorMessage(error)}
            onRetry={refetch}
          />
        )}

        {!isLoading && !isError && posts.length === 0 && (
          <div className="empty-state">
            <h3 className="empty-state-title">No blog posts published yet</h3>
            <p className="empty-state-text">
              Start by publishing your first article to the MongoDB database.
            </p>
            <Link to="/posts/new" className="btn btn-primary">
              Create First Post
            </Link>
          </div>
        )}

        {!isLoading &&
          !isError &&
          posts.length > 0 &&
          filteredPosts.length === 0 && (
            <div className="empty-state">
              <h3 className="empty-state-title">No matching articles</h3>
              <p className="empty-state-text">
                No posts matched &ldquo;{searchQuery}&rdquo;. Try a different keyword.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearchQuery('')}
              >
                Clear Search
              </button>
            </div>
          )}

        {!isLoading && !isError && filteredPosts.length > 0 && (
          <div className="posts-grid">
            {filteredPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
