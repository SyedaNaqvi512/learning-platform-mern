const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// ===== GET ALL COURSES =====
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('studentsEnrolled', 'name email');
    
    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching courses',
      error: error.message
    });
  }
});

// ===== GET SINGLE COURSE =====
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('studentsEnrolled', 'name email');
    
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching course',
      error: error.message
    });
  }
});

// ===== CREATE COURSE =====
router.post('/', async (req, res) => {
  try {
    const { title, description, instructor, duration, price, category, level, image } = req.body;
    
    const course = new Course({ 
      title, description, instructor, duration, price, category, level, image 
    });
    const savedCourse = await course.save();
    
    res.status(201).json({
      success: true,
      message: '🎉 Course created successfully!',
      data: savedCourse
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating course',
      error: error.message
    });
  }
});

// ===== UPDATE COURSE =====
router.put('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: '✅ Course updated successfully!',
      data: course
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating course',
      error: error.message
    });
  }
});

// ===== DELETE COURSE =====
router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: '🗑️ Course deleted successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting course',
      error: error.message
    });
  }
});

module.exports = router;