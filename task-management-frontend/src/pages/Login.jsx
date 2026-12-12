
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckSquare, LockKeyhole } from "lucide-react";

import { USER_KEY, getUser } from "../services/storage";
import "../styles/Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const saved = getUser();

    if (
      saved &&
      saved.email.toLowerCase() !== email.trim().toLowerCase()
    ) {
      setError("Account not found. Please register first.");
      return;
    }

    const user = saved || {
      name: "User",
      email: email.trim()
    };

    localStorage.setItem(USER_KEY, JSON.stringify(user));

    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <Link to="/login" className="auth-brand">
          <CheckSquare size={24} />
          TaskFlow
        </Link>

        <div className="visual-copy">
          <span className="eyebrow">PLAN · FOCUS · ACHIEVE</span>

          <h1>
            Make room for
            <br />
            <em>great work.</em>
          </h1>

          <p>
            Organize your day, stay focused,
            and make every task count.
          </p>
        </div>

        <div className="visual-note">
          A little progress each day adds up to big results.
        </div>
      </section>

      <section className="auth-form-side">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="mobile-brand">
            <CheckSquare size={22} />
            TaskFlow
          </div>

          <span className="form-icon">
            <LockKeyhole size={22} />
          </span>

          <h2>Welcome back</h2>
          <p className="form-subtitle">
            Sign in to continue to your workspace.
          </p>

          {error && <div className="form-error">{error}</div>}

          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn auth-submit" type="submit">
            Sign in
          </button>

          <p className="switch-auth">
            Don't have an account?
            <Link to="/register"> Create account</Link>
          </p>

          <p className="demo-hint">
            Frontend demo: register first, or enter any email
            and password to explore.
          </p>
        </form>
      </section>
    </div>
  );
}
