
import { CalendarDays, Trash2 } from "lucide-react";

export default function TaskCard({
  task,
  onStatusChange,
  onDelete,
  onEdit
}) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <div className="task-copy">
          <h3 className={task.status === "Completed" ? "task-done" : ""}>
            {task.title}
          </h3>

          <p>{task.description || "No description added."}</p>
        </div>

        <div className="task-actions">
          <button
            className="icon-btn"
            title="Edit task"
            onClick={() => onEdit(task)}
          >
            ✎
          </button>

          <button
            className="icon-btn delete-btn"
            title="Delete task"
            onClick={() => onDelete(task.id)}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="task-card-bottom">
        <span
          className={`status-pill ${task.status
            .toLowerCase()
            .replace(" ", "-")}`}
        >
          {task.status}
        </span>

        <span className={`priority-pill ${(task.priority || "Medium").toLowerCase()}`}>
          {task.priority || "Medium"} priority
        </span>

        <span className="task-date">
          <CalendarDays size={14} />
          {task.dueDate || "No due date"}
        </span>

        <select
          aria-label="Task status"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
    </article>
  );
}
