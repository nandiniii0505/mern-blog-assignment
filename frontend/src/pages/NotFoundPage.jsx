import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container page-content reading-container">
      <div className="empty-state">
        <h1 className="empty-state-title">404 &mdash; Page Not Found</h1>
        <p className="empty-state-text">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
