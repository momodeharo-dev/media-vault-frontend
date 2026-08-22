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
      <Link to="/">Home</Link>
      <Link to="/browse">Browse</Link>

      {user && <Link to="/library">My Library</Link>}

      {!user && <Link to="/login">Login</Link>}

      {!user && <Link to="/signup">Sign Up</Link>}

      {user && (
        <button onClick={handleLogout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;