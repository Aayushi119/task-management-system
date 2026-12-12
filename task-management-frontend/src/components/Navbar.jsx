
import { Bell } from "lucide-react";
import { getUser } from "../services/storage";

export default function Navbar({
  subtitle = "Here is what's happening with your tasks today."
}) {
  const user = getUser() || { name: "Guest" };

  const initial = (user.name || "U")
    .charAt(0)
    .toUpperCase();

  return (
    <header className="topbar">
      <div>
        <h2>Good to see you, {user.name || "there"}!</h2>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={18} />
        </button>

        <div className="profile-chip">
          <span className="avatar">{initial}</span>
          <span>{user.name || "User"}</span>
        </div>
      </div>
    </header>
  );
}
