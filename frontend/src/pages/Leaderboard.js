import React, { useEffect, useState } from 'react';
import { leaderboardAPI } from '../services/api';
import toast from 'react-hot-toast';
import './Leaderboard.css';

const MEDALS = ['🥇','🥈','🥉'];

export default function Leaderboard() {
  const [chefs, setChefs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    leaderboardAPI.get()
      .then(r => setChefs(r.data))
      .catch(() => toast.error('Failed to load leaderboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner"/>;

  return (
    <div className="container page-wrap">
      <div style={{marginBottom:32}}>
        <h1 className="section-title">🏆 Chef Leaderboard</h1>
        <p style={{color:'#64748b', marginTop:4}}>Ranked by total likes received</p>
      </div>

      {/* Top 3 Podium */}
      {chefs.length >= 3 && (
        <div className="podium">
          {[1,0,2].map((idx, pos) => {
            const chef = chefs[idx];
            if (!chef) return null;
            return (
              <div key={chef.id} className={`podium-slot podium-${pos+1}`}>
                <div className="podium-medal">{MEDALS[idx]}</div>
                <div className="podium-avatar">{chef.username?.[0]?.toUpperCase()}</div>
                <div className="podium-name">{chef.username}</div>
                <div className="podium-score">{chef.totalLikes} likes</div>
                <div className="podium-bar"/>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Rankings */}
      <div className="card lb-table">
        <div className="lb-header">
          <span>#</span>
          <span>Chef</span>
          <span>Total Likes</span>
          <span>Recipes</span>
        </div>
        {chefs.length === 0 ? (
          <div className="empty-state">
            <div className="emoji">👨‍🍳</div>
            <p>No chefs yet. Be the first to join!</p>
          </div>
        ) : chefs.map((chef, i) => (
          <div key={chef.id} className={`lb-row ${i < 3 ? 'top' : ''}`}>
            <span className="lb-rank">{i < 3 ? MEDALS[i] : <span className="rank-num">{i+1}</span>}</span>
            <span className="lb-chef">
              <div className="chef-avatar">{chef.username?.[0]?.toUpperCase()}</div>
              <strong>{chef.username}</strong>
            </span>
            <span className="lb-likes"><strong>{chef.totalLikes}</strong> likes</span>
            <span className="lb-recipes">{chef.recipeCount} recipes</span>
          </div>
        ))}
      </div>

      {/* Points Info */}
      <div className="card lb-info">
        <h3>How points work</h3>
        <div className="lb-points">
          <div className="lb-point-item"><span>❤️</span><strong>+1 point</strong><span>per like received</span></div>
          <div className="lb-point-item"><span>📊</span><strong>Recipe count</strong><span>secondary ranking</span></div>
        </div>
      </div>
    </div>
  );
}
