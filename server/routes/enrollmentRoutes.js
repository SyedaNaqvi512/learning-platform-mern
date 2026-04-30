const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');
const Course = require('../models/Course');

// ===== GET ALL ENROLLMENTS =====
router.get('/', async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('student', 'name email')
      .populate('course', 'title instructor category price');
    
    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching enrollments',
      error: error.message
    });
  }
});

// ===== ENROLL STUDENT IN COURSE =====
router.post('/', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    
    // Check if student exists
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }
    
    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: studentId,
      course: courseId
    });
    
    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: '⚠️ Student is already enrolled in this course!'
      });
    }
    
    // Create enrollment
    const enrollment = new Enrollment({
      student: studentId,
      course: courseId
    });
    await enrollment.save();
    
    // Update student's enrolled courses
    await Student.findByIdAndUpdate(studentId, {
      $push: { enrolledCourses: courseId }
    });
    
    // Update course's enrolled students
    await Course.findByIdAndUpdate(courseId, {
      $push: { studentsEnrolled: studentId }
    });
    
    const populatedEnrollment = await Enrollment.findById(enrollment._id)
      .populate('student', 'name email')
      .populate('course', 'title instructor');
    
    res.status(201).json({
      success: true,
      message: '🎉 Student enrolled successfully!',
      data: populatedEnrollment
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error enrolling student',
      error: error.message
    });
  }
});

// ===== GET ENROLLMENTS BY STUDENT =====
router.get('/student/:studentId', async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.params.studentId })
      .populate('course', 'title instructor category price duration level');
    
    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching student enrollments',
      error: error.message
    });
  }
});

// ===== DELETE ENROLLMENT (Unenroll) =====
router.delete('/:id', async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);
    
    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      });
    }
    
    // Remove from student's courses
    await Student.findByIdAndUpdate(enrollment.student, {
      $pull: { enrolledCourses: enrollment.course }
    });
    
    // Remove from course's students
    await Course.findByIdAndUpdate(enrollment.course, {
      $pull: { studentsEnrolled: enrollment.student }
    });
    
    await Enrollment.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: '✅ Student unenrolled successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error removing enrollment',
      error: error.message
    });
  }
});

module.exports = router;