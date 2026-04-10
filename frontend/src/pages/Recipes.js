import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { recipeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';
import toast from 'react-hot-toast';

const CUISINES = ['','Italian','Mexican','Indian','Chinese','American','Mediterranean','Japanese','Thai','French'];
const DIFFICULTIES = ['','EASY','MEDIUM','HARD'];

export default function Recipes() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [difficulty, setDifficulty] = useState('');

  useEffect(() => {
    recipeAPI.getAll()
      .then(r => { setRecipes(r.data); setFiltered(r.data); })
      .catch(() => toast.error('Failed to load recipes'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let res = recipes;
    if (search) res = res.filter(r =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.chefName?.toLowerCase().includes(search.toLowerCase()));
    if (cuisine) res = res.filter(r => r.cuisine === cuisine);
    if (difficulty) res = res.filter(r => r.difficulty === difficulty);
    setFiltered(res);
  }, [search, cuisine, difficulty, recipes]);

  const handleLike = async (id) => {
    if (!user) { toast.error('Please login'); return; }
    try {
      await recipeAPI.like(id);
      setRecipes(prev => prev.map(r => r.id === id
        ? { ...r, likeCount: r.isLiked ? r.likeCount - 1 : r.likeCount + 1, isLiked: !r.isLiked }
        : r));
    } catch { toast.error('Failed'); }
  };

  const handleBookmark = async (id) => {
    if (!user) { toast.error('Please login'); return; }
    try {
      await recipeAPI.bookmark(id);
      setRecipes(prev => prev.map(r => r.id === id ? { ...r, isBookmarked: !r.isBookmarked } : r));
      toast.success('Updated!');
    } catch { toast.error('Failed'); }
  };

  return (
    <div className="container page-wrap">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:28}}>
        <div>
          <h1 style={{fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700}}>All Recipes</h1>
          <p style={{color:'#64748b', fontSize:14, marginTop:4}}>{filtered.length} recipes found</p>
        </div>
        {user?.role === 'CHEF' && (
          <Link to="/recipes/new" className="btn btn-primary">+ Post Recipe</Link>
        )}
      </div>

      {/* Filters */}
      <div style={{display:'flex', gap:12, flexWrap:'wrap', marginBottom:28, padding:20, background:'#fff', borderRadius:12, border:'1px solid #e2e8f0'}}>
        <input className="form-input" style={{flex:2, minWidth:200}} placeholder="Search recipes or chefs..."
          value={search} onChange={e => setSearch(e.target.value)}/>
        <select className="form-input" style={{flex:1, minWidth:140}} value={cuisine} onChange={e => setCuisine(e.target.value)}>
          {CUISINES.map(c => <option key={c} value={c}>{c || 'All Cuisines'}</option>)}
        </select>
        <select className="form-input" style={{flex:1, minWidth:140}} value={difficulty} onChange={e => setDifficulty(e.target.value)}>
          {DIFFICULTIES.map(d => <option key={d} value={d}>{d || 'Any Difficulty'}</option>)}
        </select>
        {(search || cuisine || difficulty) && (
          <button className="btn btn-secondary" onClick={() => { setSearch(''); setCuisine(''); setDifficulty(''); }}>Clear</button>
        )}
      </div>

      {loading ? <div className="spinner"/> : filtered.length > 0 ? (
        <div className="grid-3">
          {filtered.map(r => (
            <RecipeCard key={r.id} recipe={r} onLike={handleLike} onBookmark={handleBookmark}/>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="emoji">🔍</div>
          <p>No recipes found. Try different filters.</p>
        </div>
      )}
    </div>
  );
}
