const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Course = require('../models/Course');

// ===== GET ALL STUDENTS =====
router.get('/', async (req, res) => {
  try {
    const students = await Student.find()
      .populate('enrolledCourses', 'title instructor category');
    
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
});

// ===== GET SINGLE STUDENT =====
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('enrolledCourses');
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching student',
      error: error.message
    });
  }
});

// ===== CREATE STUDENT =====
router.post('/', async (req, res) => {
  try {
    const { name, email, age, phone } = req.body;
    
    // Check if email already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'A student with this email already exists'
      });
    }
    
    const student = new Student({ name, email, age, phone });
    const savedStudent = await student.save();
    
    res.status(201).json({
      success: true,
      message: '🎉 Student created successfully!',
      data: savedStudent
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating student',
      error: error.message
    });
  }
});

// ===== UPDATE STUDENT =====
router.put('/:id', async (req, res) => {
  try {
    const { name, email, age, phone } = req.body;
    
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age, phone },
      { new: true, runValidators: true }
    );
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: '✅ Student updated successfully!',
      data: student
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    });
  }
});

// ===== DELETE STUDENT =====
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    // Remove student from all courses
    await Course.updateMany(
      { studentsEnrolled: req.params.id },
      { $pull: { studentsEnrolled: req.params.id } }
    );
    
    res.status(200).json({
      success: true,
      message: '🗑️ Student deleted successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    });
  }
});

module.exports = router;