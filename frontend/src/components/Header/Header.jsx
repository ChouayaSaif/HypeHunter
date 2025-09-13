import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🎮</span>
          <h1>HypeHunter</h1>
          <span className="beta-tag">BETA</span>
        </div>

        <nav className="nav">
          <a href="#trending" className="nav-link">Trending</a>
          <a href="#new" className="nav-link">New</a>
          <a href="#genres" className="nav-link">Genres</a>
        </nav>

        <div className="header-actions">
          <button className="search-btn">
            <span className="search-icon">🔍</span>
          </button>
          <button className="user-btn">
            <span className="user-icon">👤</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;