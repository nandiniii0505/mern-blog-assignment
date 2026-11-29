import { useState } from 'react';
import { Link } from 'react-router-dom';
import ErrorMessage from './ErrorMessage';

export default function PostForm({
  initialValues = { title: '', author: '', content: '' },
  submitLabel = 'Publish Post',
  isSubmitting = false,
  serverError = null,
  cancelTo = '/',
  onSubmit,
}) {
  const [title, setTitle] = useState(initialValues.title);
  const [author, setAuthor] = useState(initialValues.author);
  const [content, setContent] = useState(initialValues.content);
  const [fieldErrors, setFieldErrors] = useState({});

  function validate() {
    const errors = {};
    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();
    const trimmedContent = content.trim();

    if (trimmedTitle.length < 3) {
      errors.title = 'Title must be at least 3 characters.';
    } else if (trimmedTitle.length > 150) {
      errors.title = 'Title cannot exceed 150 characters.';
    }

    if (trimmedAuthor.length < 2) {
      errors.author = 'Author name must be at least 2 characters.';
    } else if (trimmedAuthor.length > 80) {
      errors.author = 'Author name cannot exceed 80 characters.';
    }

    if (trimmedContent.length < 10) {
      errors.content = 'Content must be at least 10 characters.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      content: content.trim(),
    });
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <ErrorMessage title="Could not save post" message={serverError} />
      )}

      <div className="form-group">
        <label htmlFor="post-title" className="form-label">
          Title
        </label>
        <input
          id="post-title"
          name="title"
          type="text"
          className={`form-input ${fieldErrors.title ? 'form-input-error' : ''}`}
          placeholder="e.g., Building Scalable REST APIs with Express"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          maxLength={150}
          required
        />
        {fieldErrors.title && (
          <p className="field-error" role="alert">
            {fieldErrors.title}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="post-author" className="form-label">
          Author
        </label>
        <input
          id="post-author"
          name="author"
          type="text"
          className={`form-input ${fieldErrors.author ? 'form-input-error' : ''}`}
          placeholder="e.g., Nandini Mishra"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          disabled={isSubmitting}
          maxLength={80}
          required
        />
        {fieldErrors.author && (
          <p className="field-error" role="alert">
            {fieldErrors.author}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="post-content" className="form-label">
          Content
        </label>
        <textarea
          id="post-content"
          name="content"
          rows={11}
          className={`form-textarea ${fieldErrors.content ? 'form-input-error' : ''}`}
          placeholder="Write your article here. Blank lines separate paragraphs..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          required
        />
        {fieldErrors.content && (
          <p className="field-error" role="alert">
            {fieldErrors.content}
          </p>
        )}
      </div>

      <div className="form-actions">
        <Link to={cancelTo} className="btn btn-secondary">
          Cancel
        </Link>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
