
import { useEffect, useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";

import Layout from "../components/Layout.jsx";
import TaskCard from "../components/TaskCard.jsx";
import { getTasks, saveTasks } from "../services/storage";
import "../styles/Dashboard.css";

const emptyForm = {
  title: "",
  description: "",
  dueDate: "",
  priority: "Medium"
};

export default function Tasks() {
  const [tasks, setTasks] = useState(getTasks);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEdit(task) {
    setEditing(task.id);

    setForm({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate || "",
      priority: task.priority || "Medium"
    });

    setShowForm(true);
  }

  function submit(e) {
    e.preventDefault();

    if (!form.title.trim()) return;

    if (editing !== null) {
      setTasks((current) =>
        current.map((task) =>
          task.id === editing
            ? { ...task, ...form, title: form.title.trim() }
            : task
        )
      );
    } else {
      setTasks((current) => [
        {
          id: Date.now(),
          ...form,
          title: form.title.trim(),
          status: "Pending"
        },
        ...current
      ]);
    }

    setForm(emptyForm);
    setEditing(null);
    setShowForm(false);
  }

  function updateStatus(id, status) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  function deleteTask(id) {
    if (window.confirm("Delete this task?")) {
      setTasks((current) =>
        current.filter((task) => task.id !== id)
      );
    }
  }

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        filter === "All" || task.status === filter;

      const matchesSearch =
        `${task.title} ${task.description}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  return (
    <Layout subtitle="Create, organize, and track your daily work.">
      <div className="tasks-heading">
        <div>
          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">
            Everything you need to get done, in one place.
          </p>
        </div>

        <button className="primary-btn" onClick={openAdd}>
          <Plus size={17} />
          Add new task
        </button>
      </div>

      {showForm && (
        <form className="task-form" onSubmit={submit}>
          <div className="form-head">
            <h3>{editing !== null ? "Edit task" : "Create a task"}</h3>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setShowForm(false)}
            >
              <X size={18} />
            </button>
          </div>

          <label>Task title *</label>
          <input
            autoFocus
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            placeholder="e.g. Prepare project presentation"
            required
          />

          <label>Description</label>
          <textarea
            rows="3"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            placeholder="Add a few details..."
          />

          <div className="form-grid">
            <div>
              <label>Due date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
              />
            </div>

            <div>
              <label>Priority</label>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div className="form-buttons">
            <button className="primary-btn" type="submit">
              {editing !== null ? "Save changes" : "Save task"}
            </button>

            <button
              className="soft-btn"
              type="button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="task-toolbar">
        <div className="search-box">
          <Search size={17} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
          />
        </div>

        <div className="filter-tabs">
          {["All", "Pending", "In Progress", "Completed"].map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="task-list">
        {visibleTasks.length ? (
          visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={updateStatus}
              onDelete={deleteTask}
              onEdit={openEdit}
            />
          ))
        ) : (
          <div className="empty-state">
            <span>✦</span>
            <h3>No tasks found</h3>
            <p>Try another search or add a new task.</p>

            <button className="primary-btn" onClick={openAdd}>
              Add your first task
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
