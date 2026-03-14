// Navbar Component - Navigation bar with role-based menu items
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check if current route is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Close menu when a link is clicked
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={user.role === 'ADMIN' ? '/admin-dashboard' : '/dashboard'} className="navbar-logo">
          AI Career Platform
        </Link>

        {/* Hamburger Menu Button */}
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          {user.role === 'ADMIN' ? (
            // Admin Menu
            <>
              <Link 
                to="/admin-dashboard" 
                className={`navbar-link ${isActive('/admin-dashboard') ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                Admin Dashboard
              </Link>
              <button onClick={() => { onLogout(); handleLinkClick(); }} className="navbar-link navbar-logout">
                Logout
              </button>
            </>
          ) : (
            // User Menu
            <>
              <Link 
                to="/dashboard" 
                className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                Dashboard
              </Link>
              <Link 
                to="/career-ai" 
                className={`navbar-link ${isActive('/career-ai') ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                Career AI
              </Link>
              <Link 
                to="/resume" 
                className={`navbar-link ${isActive('/resume') ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                Resume
              </Link>
              <Link 
                to="/english" 
                className={`navbar-link ${isActive('/english') ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                English
              </Link>
              <Link 
                to="/upgrade" 
                className={`navbar-link ${isActive('/upgrade') ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                Upgrade
              </Link>
              <div className="navbar-user">
                <span className="navbar-user-name">{user.name}</span>
                {user.subscription === 'PRO' && (
                  <span className="navbar-pro-badge">PRO</span>
                )}
              </div>
              <button onClick={() => { onLogout(); handleLinkClick(); }} className="navbar-link navbar-logout">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

