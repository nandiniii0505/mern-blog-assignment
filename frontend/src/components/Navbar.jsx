import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="Inkwell Home">
          <span className="brand-mark" aria-hidden="true">
            I
          </span>
          <span className="brand-text">Inkwell</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link-active' : 'nav-link'
            }
          >
            All Posts
          </NavLink>
          <Link to="/posts/new" className="btn btn-primary btn-sm">
            + Write Post
          </Link>
        </nav>
      </div>
    </header>
  );
}
