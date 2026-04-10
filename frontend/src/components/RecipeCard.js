import React from 'react';
import { Link } from 'react-router-dom';
import './RecipeCard.css';

const FALLBACK = 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400&h=280&fit=crop';
const FOOD_IMAGES = {
  Italian: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&h=280&fit=crop',
  Mexican: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=280&fit=crop',
  Indian:  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=280&fit=crop',
  Asian:   'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&h=280&fit=crop',
  American:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=280&fit=crop',
};

export default function RecipeCard({ recipe, onLike, onBookmark, showActions = true }) {
  const img = recipe.imageUrl || FOOD_IMAGES[recipe.cuisine] || FALLBACK;
  const diff = recipe.difficulty || 'EASY';

  return (
    <div className="recipe-card">
      <Link to={`/recipes/${recipe.id}`}>
        <div className="recipe-img-wrap">
          <img src={img} alt={recipe.title} onError={e => e.target.src = FALLBACK}/>
          <span className={`diff-badge diff-${diff.toLowerCase()}`}>{diff}</span>
        </div>
        <div className="recipe-body">
          <div className="recipe-tags">
            {recipe.cuisine && <span className="tag">{recipe.cuisine}</span>}
            {recipe.cookTime && <span className="tag">⏱ {recipe.cookTime} min</span>}
          </div>
          <h3 className="recipe-title">{recipe.title}</h3>
          {recipe.description && (
            <p className="recipe-desc">{recipe.description.slice(0, 90)}{recipe.description.length > 90 ? '…' : ''}</p>
          )}
          <div className="recipe-chef">
            <div className="chef-avatar">{recipe.chefName?.[0]?.toUpperCase()}</div>
            <span>{recipe.chefName}</span>
          </div>
        </div>
      </Link>
      {showActions && (
        <div className="recipe-actions">
          <button className={`action-btn ${recipe.isLiked ? 'liked' : ''}`} onClick={() => onLike?.(recipe.id)}>
            {recipe.isLiked ? '❤️' : '🤍'} {recipe.likeCount}
          </button>
          <button className={`action-btn ${recipe.isBookmarked ? 'bookmarked' : ''}`} onClick={() => onBookmark?.(recipe.id)}>
            {recipe.isBookmarked ? '🔖' : '📑'} Save
          </button>
        </div>
      )}
    </div>
  );
}
