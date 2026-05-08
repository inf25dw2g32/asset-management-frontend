import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getUser } from '../services/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        🔒 Asset Management
      </div>
      <div style={styles.links}>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/assets" style={styles.link}>Assets</Link>
        <Link to="/categories" style={styles.link}>Categorias</Link>
        <Link to="/inspections" style={styles.link}>Inspeções</Link>
      </div>
      <div style={styles.user}>
        <span style={styles.userInfo}>👤 {user?.name} ({user?.role})</span>
        <button onClick={handleLogout} style={styles.button}>Logout</button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a1a2e',
    padding: '0 24px',
    height: '60px',
    color: 'white',
  },
  brand: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#e94560',
  },
  links: {
    display: 'flex',
    gap: '24px',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '14px',
  },
  user: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  userInfo: {
    fontSize: '13px',
    color: '#aaa',
  },
  button: {
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default Navbar;