import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchPostById, postKeys, updatePost } from '../api/posts';
import { getErrorMessage } from '../api/client';
import PostForm from '../components/PostForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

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

  const mutation = useMutation({
    mutationFn: (values) => updatePost({ id, ...values }),
    onSuccess: (updatedPost) => {
      queryClient.setQueryData(postKeys.detail(id), updatedPost);
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      navigate(`/posts/${id}`);
    },
  });

  if (isLoading) {
    return (
      <div className="container page-content reading-container">
        <LoadingSpinner label="Loading post for editing..." />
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
          title="Unable to load post"
          message={getErrorMessage(error)}
          onRetry={refetch}
        />
      </div>
    );
  }

  return (
    <div className="container page-content reading-container">
      <Link to={`/posts/${id}`} className="back-link">
        &larr; Back to article
      </Link>

      <div className="form-card">
        <header className="form-header">
          <h1 className="form-title">Edit Blog Post</h1>
          <p className="form-subtitle">
            Update the title, author, or article content below.
          </p>
        </header>

        <PostForm
          initialValues={{
            title: post.title,
            author: post.author,
            content: post.content,
          }}
          submitLabel="Save Changes"
          isSubmitting={mutation.isPending}
          serverError={mutation.isError ? getErrorMessage(mutation.error) : null}
          cancelTo={`/posts/${id}`}
          onSubmit={(values) => mutation.mutate(values)}
        />
      </div>
    </div>
  );
}
