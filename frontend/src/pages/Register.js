import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'FOODIE' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.register(form);
      const { token, ...user } = res.data;
      login(user, token);
      toast.success(`Welcome to CulinaryConnect, ${user.username}! 🎉`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed.');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-logo">🍳</div>
        <h1 className="auth-title">Create account</h1>
        <p className="auth-sub">Join the culinary community</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input className="form-input" placeholder="chefmario" value={form.username}
              onChange={e => setForm(f => ({...f, username: e.target.value}))} required minLength={3}/>
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="you@example.com" value={form.email}
              onChange={e => setForm(f => ({...f, email: e.target.value}))} required/>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Min 6 characters" value={form.password}
              onChange={e => setForm(f => ({...f, password: e.target.value}))} required minLength={6}/>
          </div>
          <div className="form-group">
            <label className="form-label">I want to…</label>
            <div className="role-cards">
              <label className={`role-card ${form.role === 'FOODIE' ? 'selected' : ''}`}>
                <input type="radio" name="role" value="FOODIE" checked={form.role === 'FOODIE'}
                  onChange={e => setForm(f => ({...f, role: e.target.value}))}/>
                <span className="role-icon">🍽️</span>
                <strong>Foodie</strong>
                <small>Browse & discover recipes</small>
              </label>
              <label className={`role-card ${form.role === 'CHEF' ? 'selected' : ''}`}>
                <input type="radio" name="role" value="CHEF" checked={form.role === 'CHEF'}
                  onChange={e => setForm(f => ({...f, role: e.target.value}))}/>
                <span className="role-icon">👨‍🍳</span>
                <strong>Chef</strong>
                <small>Share & post recipes</small>
              </label>
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
