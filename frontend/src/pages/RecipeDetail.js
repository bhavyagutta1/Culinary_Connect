import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './RecipeDetail.css';

const FALLBACK = 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=800&h=500&fit=crop';

export default function RecipeDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recipeAPI.getById(id)
      .then(r => setRecipe(r.data))
      .catch(() => { toast.error('Recipe not found'); navigate('/recipes'); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleLike = async () => {
    if (!user) { toast.error('Please login'); return; }
    try {
      await recipeAPI.like(id);
      setRecipe(r => ({ ...r, likeCount: r.isLiked ? r.likeCount - 1 : r.likeCount + 1, isLiked: !r.isLiked }));
    } catch { toast.error('Failed'); }
  };

  const handleBookmark = async () => {
    if (!user) { toast.error('Please login'); return; }
    try {
      await recipeAPI.bookmark(id);
      setRecipe(r => ({ ...r, isBookmarked: !r.isBookmarked }));
      toast.success(recipe.isBookmarked ? 'Bookmark removed' : 'Bookmarked!');
    } catch { toast.error('Failed'); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this recipe?')) return;
    try {
      await recipeAPI.delete(id);
      toast.success('Recipe deleted');
      navigate('/recipes');
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return <div className="spinner"/>;
  if (!recipe) return null;

  const canEdit = user && (user.id === recipe.chefId || user.role === 'ADMIN');
  const ingredients = recipe.ingredients ? recipe.ingredients.split('\n').filter(Boolean) : [];
  const steps = recipe.steps ? recipe.steps.split('\n').filter(Boolean) : [];

  return (
    <div className="rd-page">
      {/* Hero */}
      <div className="rd-hero">
        <img src={recipe.imageUrl || FALLBACK} alt={recipe.title} onError={e => e.target.src = FALLBACK}/>
        <div className="rd-hero-overlay"/>
        <div className="container rd-hero-content">
          <div className="rd-breadcrumb">
            <Link to="/recipes">Recipes</Link> / <span>{recipe.cuisine || 'General'}</span>
          </div>
          <h1 className="rd-title">{recipe.title}</h1>
          <div className="rd-meta">
            <div className="rd-chef">
              <div className="chef-avatar">{recipe.chefName?.[0]?.toUpperCase()}</div>
              <span>by <strong>{recipe.chefName}</strong></span>
            </div>
            <div className="rd-stats">
              <span>❤️ {recipe.likeCount} likes</span>
              {recipe.cookTime && <span>⏱ {recipe.cookTime} min</span>}
              {recipe.difficulty && <span>📊 {recipe.difficulty}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="container rd-body">
        {/* Actions */}
        <div className="rd-actions">
          <button className={`btn ${recipe.isLiked ? 'btn-primary' : 'btn-secondary'}`} onClick={handleLike}>
            {recipe.isLiked ? '❤️ Liked' : '🤍 Like'} ({recipe.likeCount})
          </button>
          <button className={`btn ${recipe.isBookmarked ? 'btn-primary' : 'btn-secondary'}`} onClick={handleBookmark}>
            {recipe.isBookmarked ? '🔖 Saved' : '📑 Save'}
          </button>
          {canEdit && (
            <>
              <Link to={`/recipes/${id}/edit`} className="btn btn-secondary">✏️ Edit</Link>
              <button className="btn btn-danger" onClick={handleDelete}>🗑️ Delete</button>
            </>
          )}
        </div>

        <div className="rd-grid">
          <div className="rd-main">
            {recipe.description && (
              <div className="rd-section">
                <h2>About this Recipe</h2>
                <p className="rd-desc">{recipe.description}</p>
              </div>
            )}

            <div className="rd-section">
              <h2>🧺 Ingredients</h2>
              <ul className="rd-ingredients">
                {ingredients.length > 0 ? ingredients.map((ing, i) => (
                  <li key={i} className="rd-ingredient">{ing.trim()}</li>
                )) : <li className="rd-ingredient" style={{color:'#94a3b8'}}>No ingredients listed</li>}
              </ul>
            </div>

            <div className="rd-section">
              <h2>📋 Instructions</h2>
              <ol className="rd-steps">
                {steps.length > 0 ? steps.map((step, i) => (
                  <li key={i} className="rd-step">
                    <div className="step-num">{i + 1}</div>
                    <p>{step.trim()}</p>
                  </li>
                )) : <p style={{color:'#94a3b8'}}>No instructions listed</p>}
              </ol>
            </div>
          </div>

          <aside className="rd-sidebar">
            <div className="card rd-info-card">
              <h3>Recipe Info</h3>
              <div className="info-row"><span>🌍 Cuisine</span><strong>{recipe.cuisine || 'N/A'}</strong></div>
              <div className="info-row"><span>📊 Difficulty</span><strong>{recipe.difficulty || 'N/A'}</strong></div>
              <div className="info-row"><span>⏱ Cook Time</span><strong>{recipe.cookTime ? recipe.cookTime + ' min' : 'N/A'}</strong></div>
              <div className="info-row"><span>❤️ Likes</span><strong>{recipe.likeCount}</strong></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
