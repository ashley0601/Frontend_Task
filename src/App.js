import React, { useEffect, useState, useCallback, useRef } from "react";
import "./App.css";

// --- Icon Components (replacing lucide to avoid extra dependencies) ---
const IconCheck = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);
const IconPlus = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const IconTrash = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);
const IconSearch = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const IconCheckCheck = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 7 17l-5-5"></path><path d="m22 10-7.5 7.5L13 16"></path></svg>
);
const IconLayers = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
);
const IconClock = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);
const IconCircleCheck = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const IconAlertTriangle = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
);
const IconListTodo = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="6" height="6" rx="1"></rect><path d="m3 17 2 2 4-4"></path><line x1="13" y1="6" x2="21" y2="6"></line><line x1="13" y1="12" x2="21" y2="12"></line><line x1="13" y1="18" x2="21" y2="18"></line></svg>
);
const IconInbox = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>
);
const IconMenu = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>
);
const IconCalendar = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);
const IconToastSuccess = ({ size = 20, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const IconToastError = ({ size = 20, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
);


const API_URL = "https://sinderela21.pythonanywhere.com/api/tasks/";

/* ========== Toast System ========== */
function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span className="toast-icon">
            {t.type === "success" ? <IconToastSuccess /> : <IconToastError />}
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

/* ========== Confirm Modal ========== */
function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            width: 56,
            height: 56,
            background: "var(--danger-light)",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 16px",
            color: "var(--danger)",
          }}
        >
          <IconTrash size={24} />
        </div>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ========== Progress Ring ========== */
function ProgressRing({ percentage }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="progress-ring-wrap">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
        </defs>
        <circle className="progress-ring-bg" cx="60" cy="60" r={radius} />
        <circle
          className="progress-ring-fg"
          cx="60"
          cy="60"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="progress-center">
        <span className="pct">{percentage}%</span>
        <span className="pct-label">Done</span>
      </div>
    </div>
  );
}

/* ========== Main App ========== */
function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "medium",
    due_date: "",
  });

  /* Toast helper */
  const addToast = useCallback((message, type = "success") => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  /* Fetch */
  const fetchTasks = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Fetch error:", err);
      addToast("Failed to load tasks", "error");
    }
  }, [addToast]);

  /* Add */
  const addTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addToast("Please enter a task title", "error");
      return;
    }
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          category: formData.category || "General",
          priority: formData.priority,
          due_date: formData.due_date || null,
          is_completed: false,
        }),
      });
      if (res.ok) {
        setFormData({
          title: "",
          description: "",
          category: "",
          priority: "medium",
          due_date: "",
        });
        fetchTasks();
        addToast("Task created successfully");
      }
    } catch (err) {
      addToast("Failed to create task", "error");
    }
  };

  /* Toggle */
  const toggleTask = async (task) => {
    try {
      const res = await fetch(`${API_URL}${task.id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_completed: !task.is_completed }),
      });
      if (res.ok) {
        fetchTasks();
        addToast(task.is_completed ? "Task reopened" : "Task completed");
      }
    } catch (err) {
      addToast("Failed to update task", "error");
    }
  };

  /* Delete */
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`${API_URL}${deleteTarget.id}/`, {
        method: "DELETE",
      });
      if (res.ok || res.status === 204) {
        fetchTasks();
        addToast("Task deleted");
      }
    } catch (err) {
      addToast("Failed to delete task", "error");
    }
    setDeleteTarget(null);
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  /* Computed */
  const total = tasks.length;
  const completed = tasks.filter((t) => t.is_completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(
    (t) => t.priority === "high" && !t.is_completed
  ).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const filtered = tasks
    .filter((t) => {
      if (filter === "completed") return t.is_completed;
      if (filter === "pending") return !t.is_completed;
      return true;
    })
    .filter((t) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        (t.description || "").toLowerCase().includes(q) ||
        (t.category || "").toLowerCase().includes(q)
      );
    });

  const formatDate = (d) => {
    if (!d) return "";
    const date = new Date(d + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const isOverdue = (d) => {
    if (!d) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(d + "T00:00:00") < today;
  };

  /* Ripple */
  const handleRipple = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = e.clientX - rect.left - size / 2 + "px";
    ripple.style.top = e.clientY - rect.top - size / 2 + "px";
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <ToastContainer toasts={toasts} />
      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Mobile Toggle */}
      <button
        className="mobile-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <IconMenu size={22} color="#fff" />
      </button>
      <div
        className={`sidebar-backdrop ${sidebarOpen ? "open" : ""}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-inner">
          <div className="logo-area">
            <div className="logo-mark">
              <IconCheckCheck size={22} color="#fff" />
            </div>
            <div className="logo-text">
              <h2>TaskMoTo</h2>
              <span>Management System</span>
            </div>
          </div>

          {/* Progress Ring */}
          <div className="progress-section">
            <ProgressRing percentage={pct} />
            <span className="progress-label">Completion Rate</span>
          </div>

          {/* Stats */}
          <div className="sidebar-stats">
            <div className="sidebar-stats-title">Overview</div>

            <div className="stat-row">
              <div className="stat-icon total">
                <IconLayers size={18} />
              </div>
              <div className="stat-info">
                <div className="stat-val">{total}</div>
                <div className="stat-label">Total Tasks</div>
              </div>
            </div>

            <div className="stat-row">
              <div className="stat-icon pending">
                <IconClock size={18} />
              </div>
              <div className="stat-info">
                <div className="stat-val">{pending}</div>
                <div className="stat-label">Pending</div>
              </div>
            </div>

            <div className="stat-row">
              <div className="stat-icon done">
                <IconCircleCheck size={18} />
              </div>
              <div className="stat-info">
                <div className="stat-val">{completed}</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>

            <div className="stat-row">
              <div className="stat-icon high">
                {highPriority > 0 ? (
                  <span className="pulse-dot"></span>
                ) : (
                  <IconAlertTriangle size={18} />
                )}
              </div>
              <div className="stat-info">
                <div className="stat-val">{highPriority}</div>
                <div className="stat-label">High Priority</div>
              </div>
            </div>
          </div>

          <div className="sidebar-footer">Createdby Me 2.0 — Built with love  eme.</div>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        <div className="main-inner">
          <div className="top-header">
            <div className="top-header-left">
              <h1>Task Dashboard</h1>
              <p>Organize, prioritize, and track your work</p>
            </div>
            <div className="search-box">
              <span className="search-icon">
                <IconSearch size={18} />
              </span>
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Add Task Form */}
          <div className="card" style={{ marginBottom: "28px" }}>
            <div className="card-body">
              <div className="card-title">
                <span className="title-icon teal">
                  <IconPlus size={16} />
                </span>
                Add New Task
              </div>
              <form onSubmit={addTask} className="form-grid">
                <div className="form-group full">
                  <label>Task Title</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="What needs to be done?"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </div>
                <div className="form-group full">
                  <label>Description</label>
                  <textarea
                    className="form-input"
                    placeholder="Add details about this task..."
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="e.g. Work, Personal"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    className="form-input"
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    className="form-input"
                    type="date"
                    value={formData.due_date}
                    onChange={(e) =>
                      setFormData({ ...formData, due_date: e.target.value })
                    }
                  />
                </div>
                <div
                  className="form-group"
                  style={{ justifyContent: "flex-end" }}
                >
                  {/* Spacer to align button */}
                </div>
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    onClick={handleRipple}
                  >
                    <IconPlus size={16} color="#fff" />
                    Add Task
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Task List */}
          <div className="card">
            <div className="card-body">
              <div className="section-header">
                <div className="card-title" style={{ marginBottom: 0 }}>
                  <span className="title-icon blue">
                    <IconListTodo size={16} />
                  </span>
                  Tasks
                </div>
                <div className="filters">
                  {[
                    { key: "all", label: "All", count: total },
                    { key: "pending", label: "Pending", count: pending },
                    { key: "completed", label: "Completed", count: completed },
                  ].map((f) => (
                    <button
                      key={f.key}
                      className={`filter-btn ${filter === f.key ? "active" : ""}`}
                      onClick={() => setFilter(f.key)}
                    >
                      {f.label}
                      <span className="count">{f.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="task-list">
                {filtered.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <IconInbox size={32} />
                    </div>
                    <h3>
                      {search ? "No matches found" : "No tasks yet"}
                    </h3>
                    <p>
                      {search
                        ? "Try a different search term"
                        : "Create your first task to get started"}
                    </p>
                  </div>
                ) : (
                  filtered.map((task, i) => (
                    <div
                      key={task.id}
                      className={`task-card ${
                        task.is_completed ? "completed" : ""
                      }`}
                      data-priority={task.priority}
                      style={{ animationDelay: `${i * 0.05}s` }}
                    >
                      <div
                        className={`task-check ${
                          task.is_completed ? "checked" : ""
                        }`}
                        onClick={() => toggleTask(task)}
                        title={
                          task.is_completed
                            ? "Mark as pending"
                            : "Mark as complete"
                        }
                      >
                        {task.is_completed && <IconCheck size={14} color="#fff" />}
                      </div>
                      <div className="task-body">
                        <div className="task-title">{task.title}</div>
                        {task.description && (
                          <div className="task-desc">{task.description}</div>
                        )}
                        <div className="task-tags">
                          <span className="tag tag-category">
                            {task.category || "General"}
                          </span>
                          <span className={`tag tag-${task.priority}`}>
                            {task.priority === "high" && (
                              <span
                                className="pulse-dot"
                                style={{ width: 6, height: 6 }}
                              ></span>
                            )}
                            {task.priority.charAt(0).toUpperCase() +
                              task.priority.slice(1)}
                          </span>
                          {task.due_date && (
                            <span
                              className={`tag tag-date ${
                                !task.is_completed && isOverdue(task.due_date)
                                  ? "overdue"
                                  : ""
                              }`}
                            >
                              <IconCalendar size={12} />
                              {isOverdue(task.due_date) &&
                                !task.is_completed &&
                                "Overdue: "}
                              {formatDate(task.due_date)}
                            </span>
                          )}
                          <span
                            className={`tag tag-status ${
                              task.is_completed ? "completed" : "pending"
                            }`}
                          >
                            {task.is_completed ? "Completed" : "Pending"}
                          </span>
                        </div>
                      </div>
                      <div className="task-actions">
                        <button
                          className="action-btn del"
                          title="Delete task"
                          onClick={() => setDeleteTarget(task)}
                        >
                          <IconTrash size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;