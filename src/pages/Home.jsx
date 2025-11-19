import React, { useState } from 'react';
import './Home.css';

// Welcome Component
const Welcome = ({ title, subtitle }) => {
  return (
    <div className="welcome-section card">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
};

// Random Motivational Quote Component
const MotivationalQuote = () => {
  const quotes = [
    "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
    "The beautiful thing about learning is that no one can take it away from you. - B.B. King",
    "Your education is a dress rehearsal for a life that is yours to lead. - Nora Ephron",
    "The mind is not a vessel to be filled, but a fire to be kindled. - Plutarch",
    "Education is the passport to the future, for tomorrow belongs to those who prepare for it today. - Malcolm X"
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="quote-section card">
      <h2>Daily Motivation</h2>
      <blockquote className="quote">"{randomQuote}"</blockquote>
    </div>
  );
};

const Home = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.setAttribute('data-theme', !isDarkMode ? 'dark' : 'light');
  };

  return (
    <div className={`home-page ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <div className="home-header">
        <Welcome 
          title="Welcome to StudentHub" 
          subtitle="Manage your students efficiently with our comprehensive dashboard"
        />
        
        <div className="theme-switcher card">
          <h3>Theme Settings</h3>
          <button 
            onClick={toggleTheme}
            className={`theme-btn ${isDarkMode ? 'btn-primary' : 'btn-secondary'}`}
          >
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
          <p>Current theme: {isDarkMode ? 'Dark' : 'Light'}</p>
        </div>
      </div>

      <MotivationalQuote />

      <div className="features-grid grid">
        <div className="feature-card card">
          <h3>📚 Student Management</h3>
          <p>View and manage all student information in one place</p>
        </div>
        <div className="feature-card card">
          <h3>⭐ Favorites</h3>
          <p>Keep track of your favorite students for quick access</p>
        </div>
        <div className="feature-card card">
          <h3>🔍 Detailed Profiles</h3>
          <p>Access comprehensive student profiles with detailed information</p>
        </div>
      </div>
    </div>
  );
};

export default Home;