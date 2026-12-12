
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  UserRound,
  Settings,
  LogOut,
  CheckSquare
} from "lucide-react";

import { USER_KEY } from "../services/storage";

export default function Sidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem(USER_KEY);
    navigate("/login");
  }

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/tasks", label: "My Tasks", icon: ListTodo },
    { to: "/calendar", label: "Calendar", icon: CalendarDays },
    { to: "/profile", label: "My Profile", icon: UserRound },
    { to: "/settings", label: "Settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">
          <CheckSquare size={21} />
        </span>
        TaskFlow
      </div>

      <p className="side-label">WORKSPACE</p>

      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="logout-btn" onClick={logout}>
        <LogOut size={18} />
        Log out
      </button>
    </aside>
  );
}
