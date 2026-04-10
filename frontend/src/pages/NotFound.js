import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign:'center', padding:'80px 24px' }}>
      <div style={{ fontSize:72, marginBottom:16 }}>🍳</div>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:42, color:'#e11d48', marginBottom:8 }}>404</h1>
      <h2 style={{ fontSize:22, marginBottom:12 }}>Page Not Found</h2>
      <p style={{ color:'#64748b', marginBottom:32 }}>This recipe got lost in the kitchen!</p>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  );
}
