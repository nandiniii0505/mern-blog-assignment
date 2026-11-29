import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deletePost, fetchPostById, postKeys } from '../api/posts';
import { getErrorMessage } from '../api/client';
import { estimateReadTime, formatDate, getInitials } from '../utils/formatDate';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmModal from '../components/ConfirmModal';

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const {
    data: post,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: postKeys.detail(id),
    queryFn: () => fetchPostById(id),
  });

  const deleteMutation = useMutation({
    mutationFn: () => deletePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      queryClient.removeQueries({ queryKey: postKeys.detail(id) });
      navigate('/', { replace: true });
    },
  });

  if (isLoading) {
    return (
      <div className="container page-content">
        <LoadingSpinner label="Loading article..." />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container page-content reading-container">
        <Link to="/" className="back-link">
          &larr; Back to all posts
        </Link>
        <ErrorMessage
          title="Unable to load article"
          message={getErrorMessage(error)}
          onRetry={refetch}
        />
      </div>
    );
  }

  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const wasEdited =
    post.updatedAt &&
    post.createdAt &&
    new Date(post.updatedAt).getTime() - new Date(post.createdAt).getTime() > 1000;

  return (
    <div className="container page-content reading-container">
      <Link to="/" className="back-link">
        &larr; Back to all posts
      </Link>

      <article className="article-shell">
        <header className="article-header">
          <div className="article-meta-top">
            <span>{formatDate(post.createdAt)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{estimateReadTime(post.content)}</span>
            {wasEdited && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span>Updated {formatDate(post.updatedAt)}</span>
              </>
            )}
          </div>

          <h1 className="article-title">{post.title}</h1>

          <div className="article-author-bar">
            <div className="author-chip">
              <span className="author-avatar author-avatar-lg" aria-hidden="true">
                {getInitials(post.author)}
              </span>
              <div>
                <p className="author-name">{post.author}</p>
                <p className="author-subtext">Author</p>
              </div>
            </div>

            <div className="article-actions">
              <Link
                to={`/posts/${post._id}/edit`}
                className="btn btn-secondary btn-sm"
              >
                Edit Post
              </Link>
              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => setIsDeleteModalOpen(true)}
              >
                Delete
              </button>
            </div>
          </div>
        </header>

        {deleteMutation.isError && (
          <ErrorMessage
            title="Could not delete post"
            message={getErrorMessage(deleteMutation.error)}
          />
        )}

        <div className="article-body">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete blog post?"
        message={`Are you sure you want to permanently delete "${post.title}"? This action cannot be undone.`}
        confirmLabel="Delete Post"
        isLoading={deleteMutation.isPending}
        onConfirm={() => deleteMutation.mutate()}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
}
