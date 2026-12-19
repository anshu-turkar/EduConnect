
import { Link, useNavigate } from 'react-router-dom';

function Icon({ name }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    about: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    products: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 8 9 5 9-5m-18 5 9 5 9-5m-18 5 9 5 9-5" /></>,
    categories: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    contact: <><path d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3c0 1.1-.9 2-2 2C10 21 3 14 3 6c0-1.1.9-2 2-2Z" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    sell: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8m-4-4h8" /></>,
    logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
    login: <><path d="M14 17l5-5-5-5m5 5H3" /><path d="M12 3h-6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  };

  return (
    <svg
      className="nav-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Nav({ user, isCheckingAuth, onLogout }) {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = async () => {
    try {
      const res = await fetch(
        'http://localhost:3000/api/user/logout',
        {
          method: 'POST',
          credentials: 'include'
        }
      );

      if (res.ok) {
        onLogout();
        navigate('/login', { replace: true });
      }
    } catch (error) {
      console.error('Unable to log out:', error);
    }
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        Student<span>Hub.</span>
      </Link>

      {user && (
        <div className="search-box">
          <input
            type="text"
            placeholder="Search books, products, rooms..."
          />
          <button type="button" aria-label="Search">
            <Icon name="search" />
          </button>
        </div>
      )}

      <div className="nav-links">
        <Link to="/"><Icon name="home" />Home</Link>

        {!user ? (
          !isCheckingAuth && (
            <Link to="/login" className="login-btn">
              <Icon name="login" />Login
            </Link>
          )
        ) : (
          <>
            <Link to="/about"><Icon name="about" />About</Link>
            <Link to="/products"><Icon name="products" />Products</Link>
            <Link to="/categories"><Icon name="categories" />Categories</Link>
            <Link to="/contact"><Icon name="contact" />Contact</Link>
            <Link to="/profile"><Icon name="profile" />Profile</Link>

            <Link to="/sell" className="login-btn">
              <Icon name="sell" />Sell
            </Link>

            <button type="button" className="login-btn" onClick={handleLogout}>
              <Icon name="logout" />Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Nav;
