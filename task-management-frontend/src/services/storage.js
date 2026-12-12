
export const USER_KEY = "taskflow-user";
export const TASK_KEY = "taskflow-tasks";

export const starterTasks = [
  {
    id: 1,
    title: "Design the dashboard",
    description: "Complete the dashboard layout",
    status: "Completed",
    dueDate: new Date().toISOString().slice(0, 10),
    priority: "High"
  },
  {
    id: 2,
    title: "Connect backend API",
    description: "Prepare API integration",
    status: "In Progress",
    dueDate: "",
    priority: "Medium"
  },
  {
    id: 3,
    title: "Review project requirements",
    description: "Check all features",
    status: "Pending",
    dueDate: "",
    priority: "Low"
  }
];

export function getTasks() {
  try {
    const saved = localStorage.getItem(TASK_KEY);

    if (saved === null) {
      localStorage.setItem(TASK_KEY, JSON.stringify(starterTasks));
      return starterTasks;
    }

    return JSON.parse(saved);
  } catch {
    return starterTasks;
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(TASK_KEY, JSON.stringify(tasks));
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
}
