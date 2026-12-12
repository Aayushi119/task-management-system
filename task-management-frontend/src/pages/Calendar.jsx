
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

import Layout from "../components/Layout.jsx";
import { getTasks } from "../services/storage";
import "../styles/Dashboard.css";

export default function Calendar() {
  const [month, setMonth] = useState(new Date());

  const tasks = useMemo(() => getTasks(), []);

  const year = month.getFullYear();
  const currentMonth = month.getMonth();

  const firstDay = new Date(year, currentMonth, 1).getDay();
  const totalDays = new Date(year, currentMonth + 1, 0).getDate();

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1)
  ];

  const today = new Date();

  function dateKey(day) {
    return `${year}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  return (
    <Layout subtitle="Plan your work and track important dates.">
      <h1 className="page-title">Calendar</h1>

      <p className="page-subtitle">
        See your tasks by their due dates.
      </p>

      <section className="panel calendar-panel">
        <div className="calendar-head">
          <button
            className="soft-btn"
            onClick={() => setMonth(new Date(year, currentMonth - 1, 1))}
          >
            <ChevronLeft size={17} />
          </button>

          <h2>
            {month.toLocaleString("en", {
              month: "long",
              year: "numeric"
            })}
          </h2>

          <button
            className="soft-btn"
            onClick={() => setMonth(new Date(year, currentMonth + 1, 1))}
          >
            <ChevronRight size={17} />
          </button>
        </div>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div className="calendar-weekday" key={day}>
              {day}
            </div>
          ))}

          {cells.map((day, index) => (
            <div
              className={`calendar-day ${
                day &&
                today.getDate() === day &&
                today.getMonth() === currentMonth &&
                today.getFullYear() === year
                  ? "today"
                  : ""
              }`}
              key={index}
            >
              {day && (
                <>
                  <span>{day}</span>

                  {tasks
                    .filter((task) => task.dueDate === dateKey(day))
                    .map((task) => (
                      <div className="calendar-task" key={task.id}>
                        {task.title}
                      </div>
                    ))}
                </>
              )}
            </div>
          ))}
        </div>

        <div className="calendar-legend">
          <CalendarDays size={15} />
          Tasks with due dates appear on the calendar.
        </div>
      </section>
    </Layout>
  );
}
