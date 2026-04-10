import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Home.css';

export default function Home() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recipeAPI.getAll()
      .then(r => setRecipes(r.data.slice(0, 6)))
      .catch(() => toast.error('Failed to load recipes'))
      .finally(() => setLoading(false));
  }, []);

  const handleLike = async (id) => {
    if (!user) { toast.error('Please login to like recipes'); return; }
    try {
      await recipeAPI.like(id);
      setRecipes(prev => prev.map(r => r.id === id
        ? { ...r, likeCount: r.isLiked ? r.likeCount - 1 : r.likeCount + 1, isLiked: !r.isLiked }
        : r));
    } catch { toast.error('Failed to like'); }
  };

  const handleBookmark = async (id) => {
    if (!user) { toast.error('Please login to bookmark'); return; }
    try {
      await recipeAPI.bookmark(id);
      setRecipes(prev => prev.map(r => r.id === id
        ? { ...r, isBookmarked: !r.isBookmarked }
        : r));
      toast.success('Bookmark updated!');
    } catch { toast.error('Failed to bookmark'); }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg"/>
        <div className="container hero-content">
          <span className="hero-tag">🍳 Social Recipe Platform</span>
          <h1>Cook, Share & Connect with Food Lovers</h1>
          <p>Discover thousands of recipes, share your culinary creations, and join a vibrant community of passionate home cooks and professional chefs.</p>
          <div className="hero-btns">
            <Link to="/recipes" className="btn btn-primary">Explore Recipes</Link>
            {!user && <Link to="/register" className="btn btn-secondary">Join Free</Link>}
          </div>
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="container page-wrap">
        <div className="section-header">
          <div>
            <h2 className="section-title">🔥 Latest Recipes</h2>
            <p className="section-sub">Fresh from our community chefs</p>
          </div>
          <Link to="/recipes" className="btn btn-secondary btn-sm">View All</Link>
        </div>
        {loading ? (
          <div className="spinner"/>
        ) : recipes.length > 0 ? (
          <div className="grid-3">
            {recipes.map(r => (
              <RecipeCard key={r.id} recipe={r} onLike={handleLike} onBookmark={handleBookmark}/>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="emoji">🍽️</div>
            <p>No recipes yet. Be the first to share!</p>
            {user?.role === 'CHEF' && <Link to="/recipes/new" className="btn btn-primary" style={{marginTop: 16}}>Post a Recipe</Link>}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title" style={{textAlign:'center',marginBottom:40}}>Everything you need</h2>
          <div className="features-grid">
            {[
              { icon: '🍲', title: 'Discover Recipes', desc: 'Browse thousands of recipes from cuisines around the world' },
              { icon: '👨‍🍳', title: 'Share Your Creations', desc: 'Chefs can post and share their signature recipes' },
              { icon: '❤️', title: 'Like & Bookmark', desc: 'Save your favorites and show appreciation to chefs' },
              { icon: '🤖', title: 'AI Cooking Assistant', desc: 'Get instant cooking tips from our Chef AI chatbot' },
            ].map((f, i) => (
              <div key={i} className="feature-card card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
