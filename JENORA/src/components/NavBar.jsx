import { Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">ShopHub</Link>

        <div className="navbar-links">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/checkout" className="navbar-link">Cart</Link>

          {!user ? (
            <>
              <Link to="/auth" className="btn btn-secondary">Login</Link>
              <Link to="/auth" className="btn btn-primary">Signup</Link>
            </>
          ) : (
            <>
              <span>Hello, {user.email}</span>
              <button className="btn btn-secondary" onClick={logout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}