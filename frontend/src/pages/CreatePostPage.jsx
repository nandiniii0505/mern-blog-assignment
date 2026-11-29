import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost, postKeys } from '../api/posts';
import { getErrorMessage } from '../api/client';
import PostForm from '../components/PostForm';

export default function CreatePostPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: (createdPost) => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      navigate(`/posts/${createdPost._id}`);
    },
  });

  return (
    <div className="container page-content reading-container">
      <Link to="/" className="back-link">
        &larr; Back to all posts
      </Link>

      <div className="form-card">
        <header className="form-header">
          <h1 className="form-title">Create New Blog Post</h1>
          <p className="form-subtitle">
            Share a tutorial, project log, or article with your readers.
          </p>
        </header>

        <PostForm
          submitLabel="Publish Post"
          isSubmitting={mutation.isPending}
          serverError={mutation.isError ? getErrorMessage(mutation.error) : null}
          cancelTo="/"
          onSubmit={(values) => mutation.mutate(values)}
        />
      </div>
    </div>
  );
}
