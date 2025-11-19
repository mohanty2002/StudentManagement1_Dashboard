import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navbar.css';

const Navbar = ({ logoText }) => {
  const location = useLocation();
  const favorites = useSelector((state) => state.favorites.students);

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-link">
            {logoText}
          </Link>
        </div>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className={isActive('/')}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/students" className={isActive('/students')}>
              Students
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/favorites" className={isActive('/favorites')}>
              Favorites
              {favorites.length > 0 && (
                <span className="favorite-count">{favorites.length}</span>
              )}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className={isActive('/about')}>
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;