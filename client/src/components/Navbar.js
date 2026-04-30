import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🎓</span>
          <span className="brand-text">LearnHub</span>
        </Link>

        <button 
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>

        <ul className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <li>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              🏠 Home
            </Link>
          </li>
          <li>
            <Link 
              to="/courses" 
              className={`nav-link ${isActive('/courses') ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              📚 Courses
            </Link>
          </li>
          <li>
            <Link 
              to="/students" 
              className={`nav-link ${isActive('/students') ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              👨‍🎓 Students
            </Link>
          </li>
          <li>
            <Link 
              to="/enrollments" 
              className={`nav-link ${isActive('/enrollments') ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              📝 Enrollments
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;