import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>Instagram</h1>
        </div>
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="검색" 
            className="search-input"
          />
        </div>
        <div className="header-icons">
          <div className="icon">🏠</div>
          <div className="icon">✉️</div>
          <div className="icon">➕</div>
          <div className="icon">❤️</div>
          <div className="profile-icon">
            <img 
              src="/images/man.png" 
              alt="Profile" 
              className="profile-img"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
