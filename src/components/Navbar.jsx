import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav>
      <Link to="/" className="brand">
        <span className="brand-icon">MV</span>

        <span className="brand-text">
          Media Vault
        </span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/browse">Browse</Link>

        {user && (
          <Link to="/library">
            My Library
          </Link>
        )}
      </div>

      <div className="nav-actions">
        {!user && (
          <Link to="/login">
            Login
          </Link>
        )}

        {!user && (
          <Link
            to="/signup"
            className="signup-link"
          >
            Sign Up
          </Link>
        )}

        {user && (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;