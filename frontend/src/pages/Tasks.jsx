import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Tasks() {
  const api = import.meta.env.VITE_API_URL || 'http://localhost:4000';
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  // Get token from localStorage
  let token = localStorage.getItem('token');

  // Extract token from URL after Google login
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('token');
    if (urlToken) {
      localStorage.setItem('token', urlToken);
      token = urlToken; // update token variable
      window.history.replaceState({}, document.title, '/tasks'); // remove token from URL
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [token]);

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

  async function add() {
    if (!title) return;
    try {
      await axios.post(
        api + '/api/tasks',
        { title },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setTitle('');
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  }

  async function toggle(id, completed) {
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

  async function remove(id) {
    if (!confirm('Delete this task?')) return;
    try {
      await axios.delete(api + '/api/tasks/' + id, {
        headers: { Authorization: 'Bearer ' + token },
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  }

  async function saveEdit(id) {
    if (!editingTitle.trim()) return;
    try {
      await axios.put(
        api + '/api/tasks/' + id,
        { title: editingTitle },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setEditingId(null);
      setEditingTitle('');
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Sports Task Tracker</h2>

      {!token && <div style={styles.loginPrompt}>Please log in to see your tasks.</div>}

      {token && (
        <div style={styles.taskSection}>
          <div style={styles.addContainer}>
            <input
              style={styles.input}
              placeholder="Add a new task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && add()}
            />
            <button style={styles.addButton} onClick={add}>Add</button>
          </div>

          {tasks.length === 0 ? (
            <p style={styles.noTasks}>No tasks yet. Start by adding one!</p>
          ) : (
            <ul style={styles.list}>
              {tasks.map((t) => (
                <li
                  key={t._id}
                  style={{
                    ...styles.listItem,
                    borderLeft: t.completed ? '6px solid #2e7d32' : '6px solid #1976d2',
                    backgroundColor: t.completed ? '#edf7ed' : '#e9f3ff',
                  }}
                >
                  <div style={styles.taskInfo}>
                    {editingId === t._id ? (
                      <input
                        style={styles.editInput}
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                      />
                    ) : (
                      <label style={styles.taskLabel}>
                        <input
                          type="checkbox"
                          checked={t.completed}
                          onChange={() => toggle(t._id, t.completed)}
                          style={{ marginRight: '12px', transform: 'scale(1.2)' }}
                        />
                        {t.title}
                      </label>
                    )}
                  </div>

                  <div style={styles.actions}>
                    {editingId === t._id ? (
                      <button style={styles.saveButton} onClick={() => saveEdit(t._id)}>Save</button>
                    ) : (
                      <button
                        style={styles.editButton}
                        onClick={() => {
                          setEditingId(t._id);
                          setEditingTitle(t.title);
                        }}
                      >
                        Edit
                      </button>
                    )}
                    <button style={styles.deleteButton} onClick={() => remove(t._id)}>X</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '50px auto',
    padding: '30px',
    borderRadius: '20px',
    background: 'linear-gradient(to right, #fdfefe, #e3f2fd)',
    boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  },
  header: {
    textAlign: 'center',
    color: '#0d47a1',
    fontSize: '2.4rem',
    fontWeight: '700',
    marginBottom: '30px',
  },
  loginPrompt: {
    textAlign: 'center',
    color: '#777',
    fontStyle: 'italic',
  },
  taskSection: { marginTop: '20px' },
  addContainer: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: {
    flex: 1,
    padding: '14px',
    borderRadius: '12px',
    border: '1px solid #ccc',
    fontSize: '1rem',
  },
  addButton: {
    padding: '14px 25px',
    background: '#1976d2',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer',
  },
  noTasks: {
    textAlign: 'center',
    color: '#333',
    fontStyle: 'italic',
  },
  list: { listStyle: 'none', padding: 0 },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '16px 20px',
    borderRadius: '12px',
    marginBottom: '12px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.05)',
  },
  taskInfo: { display: 'flex', flexDirection: 'column' },
  taskLabel: { fontSize: '1.1rem', color: '#333', display: 'flex', alignItems: 'center' },
  actions: { display: 'flex', gap: '8px' },
  editButton: {
    background: '#ffa726',
    border: 'none',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  saveButton: {
    background: '#2e7d32',
    border: 'none',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  deleteButton: {
    background: '#e53935',
    border: 'none',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  editInput: {
    padding: '10px',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #bbb',
  },
};
