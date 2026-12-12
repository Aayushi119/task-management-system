
import { useMemo } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
  Plus
} from "lucide-react";

import Layout from "../components/Layout.jsx";
import { getTasks } from "../services/storage";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const tasks = useMemo(() => getTasks(), []);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const stats = [
    { label: "Total tasks", value: tasks.length, icon: ListTodo, tone: "purple" },
    { label: "Completed", value: completed, icon: CheckCircle2, tone: "green" },
    { label: "In progress", value: progress, icon: TrendingUp, tone: "blue" },
    { label: "Pending", value: pending, icon: Clock3, tone: "orange" }
  ];

  const percentage = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <Layout>
      <section className="welcome-banner">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>

          <h1>Let's make today productive.</h1>

          <p>Keep moving forward, one task at a time.</p>

          <Link className="banner-btn" to="/tasks">
            <Plus size={16} />
            Manage your tasks
          </Link>
        </div>

        <div className="banner-art">✦</div>
      </section>

      <div className="section-heading">
        <div>
          <h2>Overview</h2>
          <p className="muted">A quick look at your workload.</p>
        </div>

        <Link className="text-link" to="/tasks">
          View all tasks <ArrowRight size={16} />
        </Link>
      </div>

      <div className="stats-grid">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div className="stat-card" key={label}>
            <div className={`stat-icon ${tone}`}>
              <Icon size={20} />
            </div>

            <p>{label}</p>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="dashboard-lower">
        <section className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <h2>Overall progress</h2>
              <p className="muted">Your completed work</p>
            </div>

            <strong>{percentage}%</strong>
          </div>

          <div className="progress-track">
            <span style={{ width: `${percentage}%` }} />
          </div>

          <p className="muted">
            {completed} of {tasks.length} tasks completed
          </p>
        </section>

        <section className="panel tip-panel">
          <span className="tip-icon">✦</span>
          <h3>Stay focused</h3>
          <p>
            Break big goals into smaller tasks.
            Every small step counts.
          </p>

          <Link to="/calendar" className="text-link">
            View calendar <ArrowRight size={15} />
          </Link>
        </section>
      </div>

      <div className="section-heading recent-heading">
        <div>
          <h2>Recent tasks</h2>
          <p className="muted">The latest items in your task list.</p>
        </div>

        <Link className="text-link" to="/tasks">
          Manage tasks <ArrowRight size={16} />
        </Link>
      </div>

      <div className="recent-list">
        {tasks.slice(0, 4).map((task) => (
          <div className="recent-row" key={task.id}>
            <div className="recent-check">
              <CheckCircle2 size={19} />
            </div>

            <div className="recent-task">
              <b>{task.title}</b>
              <span>{task.description || "No description"}</span>
            </div>

            <span className={`status-pill ${task.status.toLowerCase().replace(" ", "-")}`}>
              {task.status}
            </span>
          </div>
        ))}

        {!tasks.length && (
          <p className="empty-inline">No tasks yet. Add your first task.</p>
        )}
      </div>
    </Layout>
  );
}
