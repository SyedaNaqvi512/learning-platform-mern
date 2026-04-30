import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  getAllEnrollments, enrollStudent, deleteEnrollment,
  getAllStudents, getAllCourses 
} from '../api/api';
import './Enrollments.css';

const Enrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: ''
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [enrollRes, studentRes, courseRes] = await Promise.all([
        getAllEnrollments(),
        getAllStudents(),
        getAllCourses()
      ]);
      setEnrollments(enrollRes.data.data);
      setStudents(studentRes.data.data);
      setCourses(courseRes.data.data);
    } catch (error) {
      toast.error('Failed to load data!');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!formData.studentId || !formData.courseId) {
      toast.warning('Please select both student and course!');
      return;
    }
    try {
      await enrollStudent(formData);
      toast.success('🎉 Student enrolled successfully!');
      setShowModal(false);
      setFormData({ studentId: '', courseId: '' });
      fetchAll();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enrollment failed!');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this enrollment?')) {
      try {
        await deleteEnrollment(id);
        toast.success('✅ Enrollment removed!');
        fetchAll();
      } catch (error) {
        toast.error('Failed to remove enrollment!');
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    if (status === 'active') return 'badge-green';
    if (status === 'completed') return 'badge-blue';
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
    <div className="enrollments-page">
      {/* Header */}
      <div className="page-header">
        <h1>📝 Enrollment Management</h1>
        <p>Manage student course enrollments</p>
      </div>

      {/* Controls */}
      <div className="enrollments-controls">
        <div className="enrollment-stats">
          <div className="enroll-stat-card">
            <span className="enroll-stat-icon">📝</span>
            <div>
              <div className="enroll-stat-num">{enrollments.length}</div>
              <div className="enroll-stat-lbl">Total Enrollments</div>
            </div>
          </div>
          <div className="enroll-stat-card">
            <span className="enroll-stat-icon">✅</span>
            <div>
              <div className="enroll-stat-num">
                {enrollments.filter(e => e.status === 'active').length}
              </div>
              <div className="enroll-stat-lbl">Active</div>
            </div>
          </div>
          <div className="enroll-stat-card">
            <span className="enroll-stat-icon">🏆</span>
            <div>
              <div className="enroll-stat-num">
                {enrollments.filter(e => e.status === 'completed').length}
              </div>
              <div className="enroll-stat-lbl">Completed</div>
            </div>
          </div>
        </div>

        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ➕ New Enrollment
        </button>
      </div>

      {/* Enrollments List */}
      {enrollments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No Enrollments Yet</h3>
          <p>Enroll a student in a course to get started!</p>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            ➕ Enroll Student
          </button>
        </div>
      ) : (
        <div className="enrollments-container">
          <div className="enrollments-grid">
            {enrollments.map(enrollment => (
              <div key={enrollment._id} className="enrollment-card card">
                <div className="enrollment-header">
                  <div className="enrollment-icons">
                    <div className="enrollment-student-icon">👨‍🎓</div>
                    <div className="enrollment-arrow">→</div>
                    <div className="enrollment-course-icon">📚</div>
                  </div>
                  <span className={`badge ${getStatusColor(enrollment.status)}`}>
                    {enrollment.status}
                  </span>
                </div>

                <div className="enrollment-details">
                  <div className="enrollment-person">
                    <label>Student</label>
                    <span className="enrollment-name">
                      {enrollment.student?.name || 'Unknown Student'}
                    </span>
                    <span className="enrollment-email">
                      {enrollment.student?.email || ''}
                    </span>
                  </div>

                  <div className="enrollment-divider">↓</div>

                  <div className="enrollment-person">
                    <label>Course</label>
                    <span className="enrollment-name">
                      {enrollment.course?.title || 'Unknown Course'}
                    </span>
                    <span className="enrollment-email">
                      👨‍🏫 {enrollment.course?.instructor || ''}
                    </span>
                  </div>
                </div>

                <div className="enrollment-footer">
                  <div className="enrollment-meta">
                    <span>📅 {formatDate(enrollment.enrollmentDate)}</span>
                    {enrollment.course?.price && (
                      <span>💰 ${enrollment.course.price}</span>
                    )}
                  </div>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(enrollment._id)}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <div className="modal-header">
              <h2>➕ New Enrollment</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            
            <div className="enrollment-modal-intro">
              <p>Select a student and a course to create a new enrollment.</p>
            </div>

            <form onSubmit={handleEnroll}>
              <div className="form-group">
                <label>👨‍🎓 Select Student *</label>
                <select
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                  required
                >
                  <option value="">-- Choose a Student --</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>📚 Select Course *</label>
                <select
                  value={formData.courseId}
                  onChange={(e) => setFormData({...formData, courseId: e.target.value})}
                  required
                >
                  <option value="">-- Choose a Course --</option>
                  {courses.map(course => (
                    <option key={course._id} value={course._id}>
                      {course.title} - ${course.price} ({course.instructor})
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  🎉 Enroll Now!
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Enrollments;