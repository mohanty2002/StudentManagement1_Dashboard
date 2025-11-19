// src/pages/About.jsx
import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>About StudentHub</h1>
        <p>Learn more about our student management dashboard</p>
      </div>

      <div className="about-content card">
        <section className="about-section">
          <h2>Project Overview</h2>
          <p>
            StudentHub is a comprehensive student management dashboard designed to help 
            educators and administrators efficiently manage student information, track 
            favorites, and access detailed student profiles.
          </p>
        </section>

        <section className="about-section">
          <h2>Features</h2>
          <ul className="features-list">
            <li>✅ Student directory with search and filtering</li>
            <li>✅ Detailed student profiles</li>
            <li>✅ Favorite student management</li>
            <li>✅ Dark/Light theme support</li>
            <li>✅ Responsive design for all devices</li>
            <li>✅ Real-time data from external APIs</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Technology Stack</h2>
          <div className="tech-stack">
            <div className="tech-item">
              <strong>Frontend:</strong> React.js
            </div>
            <div className="tech-item">
              <strong>State Management:</strong> Redux Toolkit
            </div>
            <div className="tech-item">
              <strong>Routing:</strong> React Router DOM
            </div>
            <div className="tech-item">
              <strong>API:</strong> JSONPlaceholder
            </div>
            <div className="tech-item">
              <strong>Styling:</strong> CSS3 with CSS Variables
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Learning Objectives</h2>
          <p>
            This project demonstrates proficiency in modern React development, including:
          </p>
          <ul className="objectives-list">
            <li>Component-based architecture</li>
            <li>State management with Redux</li>
            <li>API integration and data fetching</li>
            <li>Dynamic routing</li>
            <li>Responsive UI/UX design</li>
            <li>Conditional rendering</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;