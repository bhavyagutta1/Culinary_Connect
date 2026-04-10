import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import AiChatbot from './components/AiChatbot';

import Home           from './pages/Home';
import Login          from './pages/Login';
import Register       from './pages/Register';
import Recipes        from './pages/Recipes';
import RecipeDetail   from './pages/RecipeDetail';
import PostRecipe     from './pages/PostRecipe';
import Leaderboard    from './pages/Leaderboard';
import Profile        from './pages/Profile';
import Bookmarks      from './pages/Bookmarks';
import AdminDashboard from './pages/AdminDashboard';
import NotFound       from './pages/NotFound';

function PrivateRoute({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace/>;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace/>;
  return children;
}

function AppContent() {
  const { user } = useAuth();
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/"              element={<Home/>}/>
        <Route path="/login"         element={user ? <Navigate to="/" replace/> : <Login/>}/>
        <Route path="/register"      element={user ? <Navigate to="/" replace/> : <Register/>}/>
        <Route path="/recipes"       element={<Recipes/>}/>
        <Route path="/recipes/:id"   element={<RecipeDetail/>}/>
        <Route path="/leaderboard"   element={<Leaderboard/>}/>
        <Route path="/recipes/new"   element={<PrivateRoute roles={['CHEF','ADMIN']}><PostRecipe/></PrivateRoute>}/>
        <Route path="/recipes/:id/edit" element={<PrivateRoute roles={['CHEF','ADMIN']}><PostRecipe/></PrivateRoute>}/>
        <Route path="/profile"       element={<PrivateRoute><Profile/></PrivateRoute>}/>
        <Route path="/bookmarks"     element={<PrivateRoute><Bookmarks/></PrivateRoute>}/>
        <Route path="/admin"         element={<PrivateRoute roles={['ADMIN']}><AdminDashboard/></PrivateRoute>}/>
        <Route path="*"              element={<NotFound/>}/>
      </Routes>
      <AiChatbot/>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontFamily:'Inter,sans-serif', fontSize:14, borderRadius:10 }
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent/>
      </AuthProvider>
    </BrowserRouter>
  );
}
