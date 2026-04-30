import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllCourses, getAllStudents, getAllEnrollments } from '../api/api';
import './Home.css';

const Home = () => {
  const [stats, setStats] = useState({
    courses: 0,
    students: 0,
    enrollments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [coursesRes, studentsRes, enrollmentsRes] = await Promise.all([
          getAllCourses(),
          getAllStudents(),
          getAllEnrollments()
        ]);
        setStats({
          courses: coursesRes.data.count || 0,
          students: studentsRes.data.count || 0,
          enrollments: enrollmentsRes.data.count || 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🚀 Online Learning Platform</div>
          <h1 className="hero-title">
            Learn Without
            <span className="gradient-text"> Limits</span>
          </h1>
          <p className="hero-subtitle">
            Discover thousands of courses, connect with expert instructors, 
            and transform your career with our comprehensive learning platform.
          </p>
          <div className="hero-buttons">
            <Link to="/courses" className="btn-hero btn-hero-primary">
              📚 Browse Courses
            </Link>
            <Link to="/students" className="btn-hero btn-hero-secondary">
              👨‍🎓 Manage Students
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-illustration">
            <div className="floating-card card-1">
              <span>📚</span>
              <p>Learn Anywhere</p>
            </div>
            <div className="floating-card card-2">
              <span>🏆</span>
              <p>Get Certified</p>
            </div>
            <div className="floating-card card-3">
              <span>👥</span>
              <p>Join Community</p>
            </div>
            <div className="hero-emoji">🎓</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-number">
              {loading ? '...' : stats.courses}
            </div>
            <div className="stat-label">Total Courses</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👨‍🎓</div>
            <div className="stat-number">
              {loading ? '...' : stats.students}
            </div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-number">
              {loading ? '...' : stats.enrollments}
            </div>
            <div className="stat-label">Total Enrollments</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-number">4.8</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose LearnHub?</h2>
        <p className="section-subtitle">Everything you need to succeed in your learning journey</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Expert Instructors</h3>
            <p>Learn from industry professionals with years of real-world experience.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Learn Anywhere</h3>
            <p>Access your courses on any device, anytime and anywhere you want.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Get Certified</h3>
            <p>Earn certificates upon completion to showcase your new skills.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Community Support</h3>
            <p>Join a community of learners and get help whenever you need it.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Lifetime Access</h3>
            <p>Once enrolled, access your course materials forever, at your own pace.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Affordable Pricing</h3>
            <p>High quality education at prices that won't break the bank.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students already learning on our platform</p>
          <div className="cta-buttons">
            <Link to="/courses" className="btn-hero btn-hero-primary">
              Get Started Today 🚀
            </Link>
            <Link to="/enrollments" className="btn-hero btn-hero-secondary">
              View Enrollments 📋
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;