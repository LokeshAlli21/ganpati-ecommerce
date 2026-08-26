import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";
import { useApp } from "../context/AppContext";

const Home = () => {
  const { isAuthenticated, logout } = useAuth();
  const { user, clearUser } = useUser();
  const { cartCount } = useApp();

  const handleLogout = () => {
    logout();
    clearUser();
  };

  return (
    <div>
      <h1>Basic E-Commerce App</h1>

      <p>
        Welcome to the home page. Use the links below to explore the app.
      </p>

      <hr />

      <h2>Navigation</h2>

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/products">Products</Link>
          </li>

          <li>
            <Link to="/products/1">Product Details</Link>
          </li>

          <li>
            <Link to="/cart">Cart ({cartCount})</Link>
          </li>

          <li>
            <Link to="/profile">Profile</Link>
          </li>

          {!isAuthenticated && (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>

              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </nav>

      <hr />

      <h2>Authentication</h2>

      {isAuthenticated ? (
        <div>
          <p>
            Logged in as: <strong>{user?.name}</strong>
          </p>

          <p>Email: {user?.email}</p>

          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <p>You are not logged in.</p>
      )}

      <hr />

      <h2>Quick Links</h2>

      <div>
        <Link to="/products">
          <button>Browse Products</button>
        </Link>

        {" "}

        <Link to="/cart">
          <button>View Cart ({cartCount})</button>
        </Link>

        {" "}

        <Link to="/profile">
          <button>My Profile</button>
        </Link>
      </div>
    </div>
  );
};

export default Home