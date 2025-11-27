import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const api = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  // ✅ Handle Google token from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      localStorage.setItem('token', token);
      window.history.replaceState({}, document.title, '/profile'); // remove token from URL
      window.location.href = '/profile'; // redirect to profile
    }
  }, []);

  const register = async () => {
    try {
      const r = await axios.post(api + '/api/auth/register', { username, password });
      localStorage.setItem('token', r.data.token);
      window.location.href = '/profile';
    } catch (e) {
      alert(e?.response?.data?.msg || 'Error');
    }
  };

  const login = async () => {
    try {
      const r = await axios.post(api + '/api/auth/login', { username, password });
      localStorage.setItem('token', r.data.token);
      window.location.href = '/profile';
    } catch (e) {
      alert(e?.response?.data?.msg || 'Error');
    }
  };

  const google = () => {
    window.location.href = api + '/api/auth/google';
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.header}>Login / Register</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttonGroup}>
          <button onClick={login} style={{ ...styles.button, background: '#1976d2' }}>Login</button>
          <button onClick={register} style={{ ...styles.button, background: '#4caf50' }}>Register</button>
        </div>

        <hr style={styles.divider} />

        <button onClick={google} style={{ ...styles.button, background: '#db4437', width: '100%' }}>
          Sign in with Google
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e0f7fa, #f3e5f5)',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  },
  card: {
    background: '#ffffff',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    width: '350px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    marginBottom: '25px',
    fontSize: '1.8rem',
    color: '#1976d2',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    margin: '8px 0',
    borderRadius: '10px',
    border: '1px solid #ccc',
    outline: 'none',
    fontSize: '1rem',
    boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.05)',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px',
    width: '100%',
  },
  button: {
    flex: 1,
    padding: '12px',
    border: 'none',
    borderRadius: '10px',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  divider: {
    width: '100%',
    margin: '20px 0',
    border: 'none',
    height: '1px',
    background: '#ccc',
  },
};
