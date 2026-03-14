// Main App Component - Handles routing and authentication state
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Navbar from './components/Navbar';
import Welcomepage from './pages/Welcomepage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CareerAI from './pages/CareerAI';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import EnglishCoach from './pages/EnglishCoach';
import Upgrade from './pages/Upgrade';
import AdminDashboard from './pages/AdminDashboard';
import { authAPI } from './services/api';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Verify token and get user profile
      authAPI.getProfile()
        .then((userData) => {
          setUser(userData);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setUser(null);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  // Handle login
  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    setUser(userData);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  // Protected Route Component
  const ProtectedRoute = ({ children, requireAdmin = false }) => {
    if (loading) {
      return <div className="loading">Loading...</div>;
    }

    if (!user) {
      return <Navigate to="/login" replace />;
    }

    if (requireAdmin && user.role !== 'ADMIN') {
      return <Navigate to="/dashboard" replace />;
    }

    return children;
  };

  // Public Route Component (redirects to dashboard if logged in)
  const PublicRoute = ({ children }) => {
    if (loading) {
      return <div className="loading">Loading...</div>;
    }

    if (user) {
      if (user.role === 'ADMIN') {
        return <Navigate to="/admin-dashboard" replace />;
      }
      return <Navigate to="/dashboard" replace />;
    }

    return children;
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ''}>
      <Router>
        <div className="App">
          {user && <Navbar user={user} onLogout={handleLogout} />}
          
          <Routes>
          {/* Welcome Route */}
          <Route 
            path="/" 
            element={
              user ? (
                user.role === 'ADMIN' ? 
                <Navigate to="/admin-dashboard" replace /> : 
                <Navigate to="/dashboard" replace />
              ) : (
                <Welcomepage />
              )
            } 
          />

          {/* Public Routes */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login onLogin={handleLogin} />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <Register onLogin={handleLogin} />
              </PublicRoute>
            } 
          />

          {/* User Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard user={user} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/career-ai" 
            element={
              <ProtectedRoute>
                <CareerAI user={user} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/resume" 
            element={
              <ProtectedRoute>
                <ResumeAnalyzer user={user} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/english" 
            element={
              <ProtectedRoute>
                <EnglishCoach user={user} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/upgrade" 
            element={
              <ProtectedRoute>
                <Upgrade user={user} setUser={setUser} />
              </ProtectedRoute>
            } 
          />

          {/* Admin Routes */}
          <Route 
            path="/admin-dashboard" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <AdminDashboard user={user} />
              </ProtectedRoute>
            } 
          />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
    </GoogleOAuthProvider>
  );
}

export default App;

