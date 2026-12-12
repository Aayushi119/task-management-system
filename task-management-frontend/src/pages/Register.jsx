
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckSquare, UserRoundPlus } from "lucide-react";

import { USER_KEY } from "../services/storage";
import "../styles/Auth.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    localStorage.setItem(
      USER_KEY,
      JSON.stringify({
        name: name.trim(),
        email: email.trim()
      })
    );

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
          <span className="eyebrow">YOUR DAY, YOUR WAY</span>

          <h1>
            Start with a plan.
            <br />
            <em>Finish with pride.</em>
          </h1>

          <p>
            Bring your tasks together in one simple,
            calm workspace.
          </p>
        </div>

        <div className="visual-note">
          Small steps. Clear priorities. Better days.
        </div>
      </section>

      <section className="auth-form-side">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="mobile-brand">
            <CheckSquare size={22} />
            TaskFlow
          </div>

          <span className="form-icon">
            <UserRoundPlus size={22} />
          </span>

          <h2>Create your account</h2>

          <p className="form-subtitle">
            A few details and you're ready to go.
          </p>

          {error && <div className="form-error">{error}</div>}

          <label>Full name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />

          <label>Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />

          <button className="primary-btn auth-submit" type="submit">
            Create account
          </button>

          <p className="switch-auth">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

          <p className="demo-hint">
            Demo only: account details are stored in this browser.
          </p>
        </form>
      </section>
    </div>
  );
}
