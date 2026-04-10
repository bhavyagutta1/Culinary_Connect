import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './PostRecipe.css';

const CUISINES = ['Italian','Mexican','Indian','Chinese','American','Mediterranean','Japanese','Thai','French','Other'];

export default function PostRecipe() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title:'', description:'', ingredients:'', steps:'',
    cuisine:'Italian', difficulty:'EASY', cookTime:'', imageUrl:''
  });

  useEffect(() => {
    if (!user || user.role === 'FOODIE') { navigate('/'); return; }
    if (isEdit) {
      recipeAPI.getById(id).then(r => {
        const d = r.data;
        setForm({ title:d.title||'', description:d.description||'', ingredients:d.ingredients||'',
          steps:d.steps||'', cuisine:d.cuisine||'Italian', difficulty:d.difficulty||'EASY',
          cookTime:d.cookTime||'', imageUrl:d.imageUrl||'' });
      }).catch(() => { toast.error('Failed to load recipe'); navigate('/recipes'); });
    }
  }, [id, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.ingredients.trim()) { toast.error('Ingredients are required'); return; }
    if (!form.steps.trim()) { toast.error('Steps are required'); return; }
    setLoading(true);
    const payload = { ...form, cookTime: form.cookTime ? parseInt(form.cookTime) : null };
    try {
      if (isEdit) {
        await recipeAPI.update(id, payload);
        toast.success('Recipe updated!');
      } else {
        const res = await recipeAPI.create(payload);
        toast.success('Recipe posted successfully! 🎉');
        navigate(`/recipes/${res.data.id}`);
        return;
      }
      navigate(`/recipes/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save recipe');
    }
    setLoading(false);
  };

  const set = (key, val) => setForm(f => ({...f, [key]: val}));

  return (
    <div className="container page-wrap">
      <div className="pr-header">
        <h1 className="section-title">{isEdit ? '✏️ Edit Recipe' : '🍳 Post a Recipe'}</h1>
        <p style={{color:'#64748b', marginTop:4}}>Share your culinary creation with the community</p>
      </div>

      <form onSubmit={handleSubmit} className="pr-form card">
        <div className="pr-section">
          <h2>Basic Information</h2>
          <div className="form-group">
            <label className="form-label">Recipe Title *</label>
            <input className="form-input" placeholder="e.g. Classic Margherita Pizza" value={form.title}
              onChange={e => set('title', e.target.value)} required/>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" rows={3} placeholder="Brief description of your recipe..."
              value={form.description} onChange={e => set('description', e.target.value)}/>
          </div>
          <div className="form-group">
            <label className="form-label">Image URL (optional)</label>
            <input className="form-input" placeholder="https://example.com/image.jpg" value={form.imageUrl}
              onChange={e => set('imageUrl', e.target.value)}/>
            {form.imageUrl && (
              <img src={form.imageUrl} alt="Preview" className="img-preview"
                onError={e => e.target.style.display = 'none'}/>
            )}
          </div>
        </div>

        <div className="pr-section">
          <h2>Recipe Details</h2>
          <div className="pr-grid">
            <div className="form-group">
              <label className="form-label">Cuisine</label>
              <select className="form-input" value={form.cuisine} onChange={e => set('cuisine', e.target.value)}>
                {CUISINES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select className="form-input" value={form.difficulty} onChange={e => set('difficulty', e.target.value)}>
                <option>EASY</option><option>MEDIUM</option><option>HARD</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Cook Time (minutes)</label>
              <input className="form-input" type="number" min="1" placeholder="30"
                value={form.cookTime} onChange={e => set('cookTime', e.target.value)}/>
            </div>
          </div>
        </div>

        <div className="pr-section">
          <h2>Ingredients *</h2>
          <p className="pr-hint">Enter each ingredient on a new line (e.g. "2 cups flour")</p>
          <textarea className="form-input" rows={8} placeholder="2 cups all-purpose flour&#10;1 tsp salt&#10;1 tbsp olive oil&#10;..."
            value={form.ingredients} onChange={e => set('ingredients', e.target.value)} required/>
        </div>

        <div className="pr-section">
          <h2>Instructions *</h2>
          <p className="pr-hint">Enter each step on a new line</p>
          <textarea className="form-input" rows={8} placeholder="Preheat oven to 425°F&#10;Mix flour and salt in a bowl&#10;..."
            value={form.steps} onChange={e => set('steps', e.target.value)} required/>
        </div>

        <div className="pr-footer">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving…' : isEdit ? '✓ Update Recipe' : '🚀 Post Recipe'}
          </button>
        </div>
      </form>
    </div>
  );
}
