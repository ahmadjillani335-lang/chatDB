import { useState } from "react";
import api from "../services/api";

function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@chatdb.com");
  const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      onLogin(response.data.user);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="auth-shell">
        <div className="auth-showcase">
          <div className="brand-mark">DB</div>

          <span className="eyebrow">AI-powered user management</span>

          <h1>
            Manage your database with
            <span> natural language.</span>
          </h1>

          <p>
            Create, find, update and delete users by simply
            describing what you want ChatDB to do.
          </p>

          <div className="command-preview">
            <span className="command-dot" />
            <p>“Update ali@example.com city to Karachi”</p>
          </div>

          <div className="feature-row">
            <div>
              <strong>Secure</strong>
              <span>JWT authentication</span>
            </div>

            <div>
              <strong>Intelligent</strong>
              <span>Gemini-powered commands</span>
            </div>

            <div>
              <strong>Fast</strong>
              <span>Direct PostgreSQL actions</span>
            </div>
          </div>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-heading">
            <span className="login-badge">Welcome back</span>
            <h2>Sign in to ChatDB</h2>
            <p>Enter your administrator account details.</p>
          </div>

          <div className="input-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@chatdb.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <div className="error-message">{error}</div>
          )}

          <button
            className="primary-button"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Signing in
              </>
            ) : (
              <>
                Sign in
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>

          <p className="login-footer">
            Protected with encrypted password authentication.
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;