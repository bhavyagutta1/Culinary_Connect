import React, { useEffect, useState } from 'react';
import { recipeAPI, userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ bio: user?.bio || '', avatarUrl: user?.avatarUrl || '' });

  useEffect(() => {
    if (!user) return;
    recipeAPI.getByChef(user.id)
      .then(r => setRecipes(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return (
    <div className="container page-wrap">
      <div className="empty-state"><div className="emoji">🔒</div><p>Please login to view your profile</p></div>
    </div>
  );

  return (
    <div className="container page-wrap">
      <div className="profile-header card">
        <div className="profile-avatar">
          {user.avatarUrl
            ? <img src={user.avatarUrl} alt={user.username} onError={e => e.target.style.display='none'}/>
            : <span>{user.username?.[0]?.toUpperCase()}</span>
          }
        </div>
        <div className="profile-info">
          <div className="profile-name-row">
            <h1 className="profile-name">{user.username}</h1>
            <span className={`badge badge-${user.role?.toLowerCase()}`}>{user.role}</span>
          </div>
          <p className="profile-email">{user.email}</p>
          {user.bio && <p className="profile-bio">{user.bio}</p>}
          <div className="profile-stats">
            <div className="profile-stat"><strong>{recipes.length}</strong><span>Recipes</span></div>
          </div>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={() => setEditing(e => !e)}>
          ✏️ Edit Profile
        </button>
      </div>

      {editing && (
        <div className="card profile-edit">
          <h3>Edit Profile</h3>
          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea className="form-input" rows={3} value={form.bio}
              onChange={e => setForm(f => ({...f, bio: e.target.value}))}/>
          </div>
          <div style={{display:'flex', gap:10}}>
            <button className="btn btn-primary" onClick={() => { updateUser(form); setEditing(false); toast.success('Profile updated!'); }}>Save</button>
            <button className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{marginTop:32}}>
        <h2 className="section-title" style={{marginBottom:20}}>
          {user.role === 'CHEF' ? 'My Recipes' : 'My Activity'}
        </h2>
        {loading ? <div className="spinner"/> : recipes.length > 0 ? (
          <div className="grid-3">
            {recipes.map(r => <RecipeCard key={r.id} recipe={r} showActions={false}/>)}
          </div>
        ) : (
          <div className="empty-state">
            <div className="emoji">🍽️</div>
            <p>{user.role === 'CHEF' ? "You haven't posted any recipes yet." : "No activity yet."}</p>
          </div>
        )}
      </div>
    </div>
  );
}
