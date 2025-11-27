import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTasks, FaPlus, FaCheckCircle, FaClock } from 'react-icons/fa';

export default function Home() {
  const api = import.meta.env.VITE_API_URL || 'http://localhost:4000';
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) fetchUser();
    fetchTasks();
  }, []);

  async function fetchUser() {
    try {
      const r = await axios.get(api + '/api/auth/me', {
        headers: { Authorization: 'Bearer ' + token },
      });
      setUser(r.data.user);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchTasks() {
    if (!token) return;
    try {
      const r = await axios.get(api + '/api/tasks', {
        headers: { Authorization: 'Bearer ' + token },
      });
      setTasks(r.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleTask(id, completed) {
    try {
      await axios.put(
        api + '/api/tasks/' + id,
        { completed: !completed },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  }

  const addTask = () => {
    const title = prompt("Enter new task title:");
    if (!title) return;
    axios.post(api + '/api/tasks', { title }, { headers: { Authorization: 'Bearer ' + token } })
      .then(() => fetchTasks())
      .catch(err => console.error(err));
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Recent completed tasks (latest 5)
  const recentCompletedTasks = tasks
    .filter(t => t.completed)
    .slice(-5)
    .reverse(); // newest first

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Sports PWA</h1>
        <p style={styles.subtitle}>
          Welcome{user ? `, ${user.username}` : ''}! Manage your tasks efficiently.
        </p>
      </header>

      {/* Quick Stats */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <FaTasks size={24} color="#1976d2" />
          <p style={styles.statNumber}>{totalTasks}</p>
          <p style={styles.statLabel}>Total Tasks</p>
        </div>
        <div style={styles.statCard}>
          <FaCheckCircle size={24} color="#28a745" />
          <p style={styles.statNumber}>{completedTasks}</p>
          <p style={styles.statLabel}>Completed</p>
        </div>
        <div style={styles.statCard}>
          <FaClock size={24} color="#f57c00" />
          <p style={styles.statNumber}>{pendingTasks}</p>
          <p style={styles.statLabel}>Pending</p>
        </div>
      </div>

      <div style={styles.cardsContainer}>
        {/* Tasks Card */}
        <div style={styles.card}>
          <div style={styles.iconWrapper}><FaTasks size={36} color="#1976d2" /></div>
          <h2 style={styles.cardTitle}>Tasks</h2>
          {token ? (
            tasks.length > 0 ? (
              <ul style={styles.taskList}>
                {tasks.map((t) => (
                  <li
                    key={t._id}
                    style={t.completed ? styles.completedTask : styles.taskItem}
                    onClick={() => toggleTask(t._id, t.completed)}
                  >
                    {t.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={styles.emptyText}>No tasks yet. Click the "+" button to add one!</p>
            )
          ) : (
            <p style={styles.emptyText}>Please log in to see your tasks.</p>
          )}
        </div>

        {/* Progress Overview */}
        {token && totalTasks > 0 && (
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>Progress Overview</h2>
            <p>{completedTasks} of {totalTasks} tasks completed</p>
            <div style={styles.progressBarBackground}>
              <div style={{ ...styles.progressBarFill, width: `${progressPercent}%` }} />
            </div>
            <p style={styles.progressPercent}>{progressPercent}% completed</p>
          </div>
        )}
      </div>

      {/* Recent Completed Tasks */}
      {recentCompletedTasks.length > 0 && (
        <div style={{ ...styles.card, marginTop: '40px' }}>
          <h2 style={styles.cardTitle}>Recent Completed Tasks</h2>
          <ul style={styles.taskList}>
            {recentCompletedTasks.map(t => (
              <li key={t._id} style={styles.completedTask}>
                {t.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    margin: "5px auto",
    padding: "10px",
    fontFamily: '"Inter", "Segoe UI", sans-serif',
  },

  /* HEADER */
  header: {
    textAlign: "center",
    marginBottom: "50px",
  },

  title: {
    fontSize: "3.2rem",
    fontWeight: "800",
    color: "#0B4F8C",
    letterSpacing: "-1px",
    textShadow: "0 2px 12px rgba(0, 0, 0, 0.1)",
  },

  subtitle: {
    fontSize: "1.25rem",
    color: "#666",
    marginTop: "8px",
  },

  /* STATS */
  statsContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: "25px",
    flexWrap: "wrap",
  },

  statCard: {
    flex: "1 1 200px",
    padding: "25px 30px",
    borderRadius: "25px",
    textAlign: "center",
    backdropFilter: "blur(12px)",
    background:
      "rgba(255, 255, 255, 0.55)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
    transition: "0.3s ease",
  },

  statCardHover: {
    transform: "translateY(-5px)",
    boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
  },

  statNumber: {
    fontSize: "2.2rem",
    fontWeight: "800",
    marginTop: "10px",
    color: "#0B4F8C",
  },

  statLabel: {
    color: "#777",
    marginTop: "3px",
    fontSize: "0.95rem",
  },

  /* CARDS */
  cardsContainer: {
    marginTop: "35px",
    display: "flex",
    flexWrap: "wrap",
    gap: "30px",
    justifyContent: "center",
  },

  card: {
    flex: "1 1 420px",
    borderRadius: "30px",
    padding: "35px",
    background: "rgba(255, 255, 255, 0.55)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
    transition: "0.35s ease",
  },

  cardHover: {
    transform: "translateY(-6px)",
    boxShadow: "0 30px 60px rgba(0,0,0,0.18)",
  },

  cardTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#0B4F8C",
    marginBottom: "20px",
  },

  /* TASK LIST */
  taskList: {
    listStyle: "none",
    padding: 0,
    marginTop: "15px",
    maxHeight: "300px",
    overflowY: "auto",
  },

  taskItem: {
    padding: "15px 20px",
    background: "linear-gradient(135deg, #E3F1FF, #F0F7FF)",
    borderLeft: "6px solid #0B4F8C",
    borderRadius: "16px",
    marginBottom: "12px",
    cursor: "pointer",
    color: "#0B4475",
    fontWeight: "500",
    boxShadow: "0 5px 12px rgba(0,0,0,0.08)",
    transition: "0.25s ease",
  },

  taskItemHover: {
    transform: "scale(1.02)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
  },

  completedTask: {
    padding: "15px 20px",
    background: "linear-gradient(135deg, #F5F5F5, #EAEAEA)",
    borderRadius: "16px",
    borderLeft: "6px solid #28A745",
    marginBottom: "12px",
    textDecoration: "line-through",
    color: "#999",
    fontWeight: "500",
    boxShadow: "0 5px 12px rgba(0,0,0,0.07)",
    transition: "0.25s ease",
  },

  emptyText: {
    marginTop: "10px",
    color: "#777",
    fontStyle: "italic",
  },

  /* PROGRESS BAR */
  progressBarBackground: {
    width: "100%",
    height: "22px",
    borderRadius: "20px",
    background: "#d6d6d6",
    overflow: "hidden",
    marginTop: "15px",
  },

  progressBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #0B4F8C, #3EA2FF)",
    transition: "0.6s ease",
  },

  progressPercent: {
    marginTop: "10px",
    textAlign: "right",
    color: "#0B4F8C",
    fontWeight: "700",
  },

  /* FAB BUTTON */
  fab: {
    position: "fixed",
    bottom: "35px",
    right: "35px",
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #0B4F8C, #147ED6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
    cursor: "pointer",
    color: "white",
    fontSize: "28px",
    transition: "0.3s ease",
  },

  fabHover: {
    transform: "scale(1.07)",
    boxShadow: "0 25px 55px rgba(0,0,0,0.35)",
  },
};

