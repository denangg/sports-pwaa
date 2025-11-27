import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const logged = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    location.reload();
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.leftLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/tasks" style={styles.link}>Tasks</Link>
        <Link to="/profile" style={styles.link}>Profile</Link>
      </div>
      <div style={styles.rightAction}>
        {logged ? (
          <button style={styles.logoutButton} onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login" style={styles.loginLink}>Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 30px',
    backgroundColor: '#fff',
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
    borderBottom: '1px solid #e0e0e0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  },
  leftLinks: {
    display: 'flex',
    gap: '25px',
  },
  link: {
    textDecoration: 'none',
    color: '#1565c0',
    fontWeight: '600',
    fontSize: '1rem',
    position: 'relative',
    transition: 'color 0.2s',
  },
  rightAction: {},
  logoutButton: {
    padding: '8px 20px',
    backgroundColor: '#d32f2f',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
  },
  loginLink: {
    padding: '8px 20px',
    backgroundColor: '#1976d2',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
  },
};
