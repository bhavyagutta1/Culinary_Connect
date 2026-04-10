import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/login');
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">🍳</span>
          <span className="brand-text">CulinaryConnect</span>
        </Link>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/recipes" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Recipes</NavLink>
          <NavLink to="/leaderboard" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Leaderboard</NavLink>
          {user?.role === 'CHEF' && (
            <NavLink to="/recipes/new" className="nav-link cta" onClick={() => setOpen(false)}>+ Post Recipe</NavLink>
          )}
          {user?.role === 'ADMIN' && (
            <NavLink to="/admin" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Admin</NavLink>
          )}
        </div>

        <div className="nav-actions">
          {user ? (
            <div className="user-menu" onBlur={() => setTimeout(() => setOpen(false), 200)}>
              <button className="user-btn" onClick={() => setOpen(o => !o)}>
                <div className="avatar">{user.username?.[0]?.toUpperCase()}</div>
                <span className="user-name">{user.username}</span>
                <span className="badge badge-{user.role.toLowerCase()}" style={{marginLeft: 4}}>
                  {user.role}
                </span>
              </button>
              {open && (
                <div className="dropdown">
                  <Link to="/profile" className="dropdown-item" onClick={() => setOpen(false)}>👤 Profile</Link>
                  <Link to="/bookmarks" className="dropdown-item" onClick={() => setOpen(false)}>🔖 Bookmarks</Link>
                  {user.role === 'ADMIN' && <Link to="/admin" className="dropdown-item" onClick={() => setOpen(false)}>🛡 Admin</Link>}
                  <hr className="dropdown-divider"/>
                  <button className="dropdown-item logout-btn" onClick={handleLogout}>🚪 Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="btn btn-secondary btn-sm">Sign In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Join Free</Link>
            </div>
          )}
          <button className="hamburger" onClick={() => setOpen(o => !o)}>
            <span/><span/><span/>
          </button>
        </div>
      </div>
    </nav>
  );
}
