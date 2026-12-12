
import { useState } from "react";
import { UserRound, Mail, Save } from "lucide-react";

import Layout from "../components/Layout.jsx";
import { getUser, USER_KEY } from "../services/storage";
import "../styles/Dashboard.css";

export default function Profile() {
  const user = getUser() || { name: "Guest", email: "" };

  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [saved, setSaved] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    localStorage.setItem(
      USER_KEY,
      JSON.stringify({
        ...user,
        name: name.trim(),
        email: email.trim()
      })
    );

    setSaved(true);
  }

  return (
    <Layout subtitle="Manage your personal information.">
      <h1 className="page-title">My Profile</h1>

      <p className="page-subtitle">
        Update your account details.
      </p>

      <section className="panel profile-panel">
        <div className="profile-avatar-large">
          {(name || "U").charAt(0).toUpperCase()}
        </div>

        <h2>{name || "Your name"}</h2>
        <p className="muted">{email}</p>

        <form className="profile-form" onSubmit={handleSubmit}>
          <label>
            <UserRound size={15} />
            Full name
          </label>

          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSaved(false);
            }}
            required
          />

          <label>
            <Mail size={15} />
            Email address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSaved(false);
            }}
            required
          />

          {saved && (
            <p className="success-message">
              Profile updated successfully.
            </p>
          )}

          <button className="primary-btn" type="submit">
            <Save size={16} />
            Save changes
          </button>
        </form>
      </section>
    </Layout>
  );
}
