import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getAllStudents, createStudent, updateStudent, deleteStudent } from '../api/api';
import './Students.css';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    phone: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await getAllStudents();
      setStudents(response.data.data);
    } catch (error) {
      toast.error('Failed to load students!');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editStudent) {
        await updateStudent(editStudent._id, formData);
        toast.success('✅ Student updated successfully!');
      } else {
        await createStudent(formData);
        toast.success('🎉 Student added successfully!');
      }
      setShowModal(false);
      resetForm();
      fetchStudents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong!');
    }
  };

  const handleEdit = (student) => {
    setEditStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      phone: student.phone || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id);
        toast.success('🗑️ Student deleted!');
        fetchStudents();
      } catch (error) {
        toast.error('Failed to delete student!');
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', age: '', phone: '' });
    setEditStudent(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getAvatarColor = (name) => {
    const colors = [
      '#667eea', '#f5576c', '#11998e', '#f7971e', '#764ba2',
      '#0f3460', '#e44d26', '#563d7c'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="students-page">
      {/* Header */}
      <div className="page-header">
        <h1>👨‍🎓 Student Management</h1>
        <p>Add and manage all students on the platform</p>
      </div>

      {/* Controls */}
      <div className="students-controls">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search students by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          ➕ Add New Student
        </button>
      </div>

      {/* Stats Bar */}
      <div className="students-stats">
        <div className="students-stat">
          <span className="stat-num">{students.length}</span>
          <span className="stat-lbl">Total Students</span>
        </div>
        <div className="students-stat">
          <span className="stat-num">
            {students.filter(s => s.enrolledCourses?.length > 0).length}
          </span>
          <span className="stat-lbl">Enrolled</span>
        </div>
        <div className="students-stat">
          <span className="stat-num">
            {students.filter(s => !s.enrolledCourses?.length).length}
          </span>
          <span className="stat-lbl">Not Enrolled</span>
        </div>
      </div>

      {/* Students List */}
      {filteredStudents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👨‍🎓</div>
          <h3>No Students Found</h3>
          <p>Add your first student to get started!</p>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            ➕ Add Student
          </button>
        </div>
      ) : (
        <div className="students-container">
          <div className="students-table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Phone</th>
                  <th>Courses Enrolled</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student._id}>
                    <td>
                      <div className="student-info">
                        <div 
                          className="student-avatar"
                          style={{ background: getAvatarColor(student.name) }}
                        >
                          {getInitials(student.name)}
                        </div>
                        <span className="student-name">{student.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="student-email">📧 {student.email}</span>
                    </td>
                    <td>
                      <span className="student-age">🎂 {student.age} yrs</span>
                    </td>
                    <td>
                      <span className="student-phone">
                        {student.phone ? `📱 ${student.phone}` : '-'}
                      </span>
                    </td>
                    <td>
                      <div className="enrolled-courses">
                        {student.enrolledCourses?.length > 0 ? (
                          <span className="badge badge-blue">
                            📚 {student.enrolledCourses.length} Course(s)
                          </span>
                        ) : (
                          <span className="badge badge-red">Not Enrolled</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn btn-warning btn-sm" onClick={() => handleEdit(student)}>
                          ✏️ Edit
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(student._id)}>
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h2>{editStudent ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ahmed Khan"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Age *</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="e.g. 20"
                    min="10"
                    max="100"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. ahmed@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +92-300-1234567"
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editStudent ? '✅ Update Student' : '🎉 Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;