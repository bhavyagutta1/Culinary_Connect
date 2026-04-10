import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') { navigate('/'); return; }
    loadStats();
  }, [user]);

  const loadStats = async () => {
    setLoading(true);
    try {
      const s = await adminAPI.getStats();
      setStats(s.data);
    } catch { toast.error('Failed to load stats'); }
    setLoading(false);
  };

  const loadUsers = async () => {
    setLoading(true);
    try {
      const u = await adminAPI.getUsers();
      setUsers(u.data);
    } catch { toast.error('Failed to load users'); }
    setLoading(false);
  };

  const handleTab = (t) => {
    setTab(t);
    if (t === 'users' && users.length === 0) loadUsers();
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await adminAPI.deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
      toast.success('User deleted');
    } catch { toast.error('Failed'); }
  };

  return (
    <div className="container page-wrap">
      <h1 className="section-title" style={{marginBottom:28}}>🛡️ Admin Dashboard</h1>

      <div className="admin-tabs">
        {['stats','users'].map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => handleTab(t)}>
            {t === 'stats' ? '📊 Statistics' : '👥 Users'}
          </button>
        ))}
      </div>

      {loading && <div className="spinner"/>}

      {!loading && tab === 'stats' && stats && (
        <div className="stats-grid">
          {[
            { label:'Total Users', value: stats.totalUsers, icon:'👥' },
            { label:'Chefs', value: stats.chefs, icon:'👨‍🍳' },
            { label:'Foodies', value: stats.foodies, icon:'🍽️' },
            { label:'Admins', value: stats.admins, icon:'🛡️' },
          ].map((s, i) => (
            <div key={i} className="stat-card card">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {!loading && tab === 'users' && (
        <div className="card admin-table">
          <div className="admin-table-header">
            <span>User</span><span>Email</span><span>Role</span><span>Actions</span>
          </div>
          {users.length === 0 ? (
            <div className="empty-state"><div className="emoji">👥</div><p>No users found</p></div>
          ) : users.map(u => (
            <div key={u.id} className="admin-row">
              <span className="admin-user">
                <div className="chef-avatar">{u.username?.[0]?.toUpperCase()}</div>
                <strong>{u.username}</strong>
              </span>
              <span className="admin-email">{u.email}</span>
              <span><span className={`badge badge-${u.role?.toLowerCase()}`}>{u.role}</span></span>
              <span>
                {u.id !== user.id && (
                  <button className="btn btn-danger btn-sm" onClick={() => handleDeleteUser(u.id)}>Delete</button>
                )}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
