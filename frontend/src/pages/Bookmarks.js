import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';
import toast from 'react-hot-toast';

export default function Bookmarks() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    recipeAPI.getBookmarks()
      .then(r => setRecipes(r.data))
      .catch(() => toast.error('Failed to load bookmarks'))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return (
    <div className="container page-wrap">
      <div className="empty-state"><div className="emoji">🔒</div><p>Please login to view bookmarks</p></div>
    </div>
  );

  return (
    <div className="container page-wrap">
      <h1 className="section-title" style={{marginBottom:28}}>🔖 My Bookmarks</h1>
      {loading ? <div className="spinner"/> : recipes.length > 0 ? (
        <div className="grid-3">
          {recipes.map(r => <RecipeCard key={r.id} recipe={r} showActions={false}/>)}
        </div>
      ) : (
        <div className="empty-state">
          <div className="emoji">🔖</div>
          <p>No bookmarks yet. Save recipes you love!</p>
          <Link to="/recipes" className="btn btn-primary" style={{marginTop:16}}>Browse Recipes</Link>
        </div>
      )}
    </div>
  );
}
