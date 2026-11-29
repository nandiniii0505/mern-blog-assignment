export default function ErrorMessage({
  title = 'Something went wrong',
  message,
  onRetry,
}) {
  return (
    <div className="error-banner" role="alert">
      <div className="error-banner-body">
        <h2 className="error-banner-title">{title}</h2>
        <p className="error-banner-text">{message}</p>
      </div>
      {onRetry && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
