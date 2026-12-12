
import { useState } from "react";
import { Bell, Moon, ShieldCheck, Trash2 } from "lucide-react";

import Layout from "../components/Layout.jsx";
import { TASK_KEY } from "../services/storage";
import "../styles/Dashboard.css";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [compact, setCompact] = useState(false);
  const [message, setMessage] = useState("");

  function clearTasks() {
    if (window.confirm("Delete all saved demo tasks?")) {
      localStorage.removeItem(TASK_KEY);
      setMessage("Demo tasks cleared. Refresh the Dashboard to see the change.");
    }
  }

  return (
    <Layout subtitle="Choose how TaskFlow works for you.">
      <h1 className="page-title">Settings</h1>

      <p className="page-subtitle">
        Manage your application preferences.
      </p>

      <section className="panel settings-panel">
        <div className="setting-row">
          <div className="setting-icon">
            <Bell size={19} />
          </div>

          <div className="setting-copy">
            <b>Notifications</b>
            <span>Receive task reminders and updates.</span>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span />
          </label>
        </div>

        <div className="setting-row">
          <div className="setting-icon">
            <Moon size={19} />
          </div>

          <div className="setting-copy">
            <b>Compact view</b>
            <span>Use a tighter layout for task lists.</span>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={compact}
              onChange={(e) => setCompact(e.target.checked)}
            />
            <span />
          </label>
        </div>

        <div className="setting-row">
          <div className="setting-icon">
            <ShieldCheck size={19} />
          </div>

          <div className="setting-copy">
            <b>Privacy</b>
            <span>Your demo data is stored in this browser only.</span>
          </div>

          <span className="settings-tag">Local demo</span>
        </div>

        <div className="setting-row">
          <div className="setting-icon danger-icon">
            <Trash2 size={19} />
          </div>

          <div className="setting-copy">
            <b>Clear demo tasks</b>
            <span>Remove all saved tasks from this browser.</span>
          </div>

          <button className="soft-btn danger-text" onClick={clearTasks}>
            Clear tasks
          </button>
        </div>

        {message && <p className="success-message">{message}</p>}
      </section>
    </Layout>
  );
}
