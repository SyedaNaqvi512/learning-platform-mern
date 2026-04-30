import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getAllCourses, createCourse, updateCourse, deleteCourse } from '../api/api';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editCourse, setEditCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    duration: '',
    price: '',
    category: 'Web Development',
    level: 'Beginner',
    image: ''
  });

  const categories = ['All', 'Web Development', 'Mobile Development', 'Data Science', 
                       'Machine Learning', 'Design', 'Business', 'Other'];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await getAllCourses();
      setCourses(response.data.data);
    } catch (error) {
      toast.error('Failed to load courses!');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editCourse) {
        await updateCourse(editCourse._id, formData);
        toast.success('✅ Course updated successfully!');
      } else {
        await createCourse(formData);
        toast.success('🎉 Course created successfully!');
      }
      setShowModal(false);
      resetForm();
      fetchCourses();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong!');
    }
  };

  const handleEdit = (course) => {
    setEditCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      duration: course.duration,
      price: course.price,
      category: course.category,
      level: course.level,
      image: course.image || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await deleteCourse(id);
        toast.success('🗑️ Course deleted!');
        fetchCourses();
      } catch (error) {
        toast.error('Failed to delete course!');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '', description: '', instructor: '', duration: '',
      price: '', category: 'Web Development', level: 'Beginner', image: ''
    });
    setEditCourse(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredCourses = courses.filter(course => {
    const matchSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = filterCategory === 'All' || course.category === filterCategory;
    return matchSearch && matchCategory;
  });

  const getLevelColor = (level) => {
    if (level === 'Beginner') return 'badge-green';
    if (level === 'Intermediate') return 'badge-orange';
    return 'badge-red';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="courses-page">
      {/* Header */}
      <div className="page-header">
        <h1>📚 Course Management</h1>
        <p>Create and manage all available courses</p>
      </div>

      {/* Controls */}
      <div className="courses-controls">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search courses or instructors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filterCategory === cat ? 'active' : ''}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          ➕ Add New Course
        </button>
      </div>

      {/* Course Count */}
      <div className="results-count">
        Showing {filteredCourses.length} of {courses.length} courses
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>No Courses Found</h3>
          <p>Add your first course to get started!</p>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            ➕ Add Course
          </button>
        </div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div key={course._id} className="course-card card">
              <div className="course-image">
                <img 
                  src={course.image || `https://via.placeholder.com/300x180/667eea/ffffff?text=${encodeURIComponent(course.title)}`}
                  alt={course.title}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/300x180/667eea/ffffff?text=Course`;
                  }}
                />
                <div className="course-category-badge">{course.category}</div>
              </div>
              <div className="course-body">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                
                <div className="course-meta">
                  <span>👨‍🏫 {course.instructor}</span>
                  <span>⏱️ {course.duration}</span>
                </div>

                <div className="course-footer">
                  <div className="course-info">
                    <span className={`badge ${getLevelColor(course.level)}`}>{course.level}</span>
                    <span className="course-price">${course.price}</span>
                  </div>
                  <div className="course-stats">
                    <span className="students-count">
                      👥 {course.studentsEnrolled?.length || 0} students
                    </span>
                  </div>
                </div>

                <div className="course-actions">
                  <button className="btn btn-warning" onClick={() => handleEdit(course)}>
                    ✏️ Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(course._id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h2>{editCourse ? '✏️ Edit Course' : '➕ Add New Course'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Course Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. React.js Complete Course"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Instructor *</label>
                  <input
                    type="text"
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleChange}
                    placeholder="e.g. John Smith"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write course description..."
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange} required>
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Level *</label>
                  <select name="level" value={formData.level} onChange={handleChange} required>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duration *</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g. 30 hours"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price ($) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="e.g. 49.99"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Image URL (Optional)</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editCourse ? '✅ Update Course' : '🎉 Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;