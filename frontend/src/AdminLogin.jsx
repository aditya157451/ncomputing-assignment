import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import "./AdminLogin.css";

function AdminLogin() {
  const { login, isAuthenticated, loading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (loading) {
    return (
      <div className="login-page">
        <div className="login-card">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to={location.state?.from || "/admin/orders"}
        replace
      />
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    const success = login(username, password);

    if (success) {
      const destination =
        location.state?.from || "/admin/orders";

      navigate(destination, { replace: true });
    } else {
      setError("Invalid username or password.");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-brand">
          NCOMPUTING
        </div>

        <p className="login-label">
          ADMIN PANEL
        </p>

        <h1>Admin Login</h1>

        <p className="login-description">
          Sign in to manage products and customer orders.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-button"
          >
            Login to Admin
          </button>

        </form>

        <button
          type="button"
          className="back-store-button"
          onClick={() => navigate("/")}
        >
          ← Back to Store
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;