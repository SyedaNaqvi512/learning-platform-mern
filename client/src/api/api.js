import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

// ===== STUDENT APIs =====
export const getAllStudents = () => axios.get(`${BASE_URL}/students`);
export const getStudent = (id) => axios.get(`${BASE_URL}/students/${id}`);
export const createStudent = (data) => axios.post(`${BASE_URL}/students`, data);
export const updateStudent = (id, data) => axios.put(`${BASE_URL}/students/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${BASE_URL}/students/${id}`);

// ===== COURSE APIs =====
export const getAllCourses = () => axios.get(`${BASE_URL}/courses`);
export const getCourse = (id) => axios.get(`${BASE_URL}/courses/${id}`);
export const createCourse = (data) => axios.post(`${BASE_URL}/courses`, data);
export const updateCourse = (id, data) => axios.put(`${BASE_URL}/courses/${id}`, data);
export const deleteCourse = (id) => axios.delete(`${BASE_URL}/courses/${id}`);

// ===== ENROLLMENT APIs =====
export const getAllEnrollments = () => axios.get(`${BASE_URL}/enrollments`);
export const enrollStudent = (data) => axios.post(`${BASE_URL}/enrollments`, data);
export const getStudentEnrollments = (studentId) => axios.get(`${BASE_URL}/enrollments/student/${studentId}`);
export const deleteEnrollment = (id) => axios.delete(`${BASE_URL}/enrollments/${id}`);