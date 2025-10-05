// Main JavaScript for Exam Management System - Flask Version

// Global variables
let currentUser = null;
let students = [];
let departments = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Business Administration',
    'Commerce',
    'Arts',
    'Science'
];

let subjects = {
    'Computer Science': {
        '1st Year': ['Programming Fundamentals', 'Data Structures', 'Computer Networks', 'Database Systems'],
        '2nd Year': ['Object Oriented Programming', 'Algorithm Design', 'Web Development', 'Software Engineering'],
        '3rd Year': ['Machine Learning', 'Cloud Computing', 'Cybersecurity', 'Project Management'],
        '4th Year': ['Artificial Intelligence', 'Big Data Analytics', 'IoT', 'Final Year Project']
    },
    'Information Technology': {
        '1st Year': ['IT Fundamentals', 'Programming Basics', 'Digital Logic', 'Computer Architecture'],
        '2nd Year': ['Web Technologies', 'Database Management', 'Network Security', 'System Analysis'],
        '3rd Year': ['Mobile App Development', 'Cloud Services', 'Data Analytics', 'IT Project Management'],
        '4th Year': ['Enterprise Systems', 'Digital Transformation', 'IT Strategy', 'Capstone Project']
    },
    'Electronics & Communication': {
        '1st Year': ['Basic Electronics', 'Digital Electronics', 'Circuit Theory', 'Signals & Systems'],
        '2nd Year': ['Communication Systems', 'Microprocessors', 'Antenna Theory', 'Digital Signal Processing'],
        '3rd Year': ['Wireless Communication', 'VLSI Design', 'Optical Communication', 'Satellite Communication'],
        '4th Year': ['5G Networks', 'IoT Systems', 'Advanced Communication', 'Final Project']
    }
    // Add more departments as needed
};

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`/api${endpoint}`, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        showAlert('Network error. Please try again.', 'danger');
        throw error;
    }
}

// Utility Functions
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function generateStudentId() {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `STU${year}${random}`;
}

function calculateGPA(marks) {
    if (marks >= 90) return 4.0;
    if (marks >= 85) return 3.7;
    if (marks >= 80) return 3.3;
    if (marks >= 75) return 3.0;
    if (marks >= 70) return 2.7;
    if (marks >= 65) return 2.3;
    if (marks >= 60) return 2.0;
    if (marks >= 55) return 1.7;
    if (marks >= 50) return 1.3;
    return 0.0;
}

function getGrade(marks) {
    if (marks >= 90) return 'A+';
    if (marks >= 85) return 'A';
    if (marks >= 80) return 'A-';
    if (marks >= 75) return 'B+';
    if (marks >= 70) return 'B';
    if (marks >= 65) return 'B-';
    if (marks >= 60) return 'C+';
    if (marks >= 55) return 'C';
    if (marks >= 50) return 'C-';
    return 'F';
}

// Authentication Functions
function login(username, password) {
    // Simulate authentication
    if (username === 'admin' && password === 'admin123') {
        currentUser = {
            username: username,
            role: 'admin',
            name: 'Administrator'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        return true;
    }
    return false;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    window.location.href = '../login.html';
}

function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    currentUser = JSON.parse(user);
    return true;
}

// Student Management Functions
async function addStudent(studentData) {
    try {
        const response = await apiCall('/students', 'POST', studentData);
        showAlert('Student added successfully!', 'success');
        return response;
    } catch (error) {
        showAlert('Failed to add student. Please try again.', 'danger');
        throw error;
    }
}

async function updateStudent(studentId, updatedData) {
    try {
        const response = await apiCall(`/students/${studentId}`, 'PUT', updatedData);
        showAlert('Student updated successfully!', 'success');
        return response;
    } catch (error) {
        showAlert('Failed to update student. Please try again.', 'danger');
        throw error;
    }
}

async function deleteStudent(studentId) {
    try {
        await apiCall(`/students/${studentId}`, 'DELETE');
        showAlert('Student deleted successfully!', 'success');
        return true;
    } catch (error) {
        showAlert('Failed to delete student. Please try again.', 'danger');
        throw error;
    }
}

async function getStudent(studentId) {
    try {
        return await apiCall(`/students/${studentId}`);
    } catch (error) {
        showAlert('Failed to fetch student details.', 'danger');
        throw error;
    }
}

async function getAllStudents() {
    try {
        const response = await apiCall('/students');
        students = response;
        return students;
    } catch (error) {
        showAlert('Failed to fetch students.', 'danger');
        return [];
    }
}

async function searchStudents(query) {
    try {
        const response = await apiCall(`/students/search?q=${encodeURIComponent(query)}`);
        return response;
    } catch (error) {
        showAlert('Failed to search students.', 'danger');
        return [];
    }
}

// Results Management Functions
async function addResult(resultData) {
    try {
        const response = await apiCall('/results', 'POST', resultData);
        showAlert('Result added successfully!', 'success');
        return response;
    } catch (error) {
        showAlert('Failed to add result. Please try again.', 'danger');
        throw error;
    }
}

async function getResults(studentId = null) {
    try {
        const endpoint = studentId ? `/results?student_id=${studentId}` : '/results';
        const response = await apiCall(endpoint);
        return response;
    } catch (error) {
        showAlert('Failed to fetch results.', 'danger');
        return [];
    }
}

async function deleteResult(resultId) {
    try {
        await apiCall(`/results/${resultId}`, 'DELETE');
        showAlert('Result deleted successfully!', 'success');
        return true;
    } catch (error) {
        showAlert('Failed to delete result. Please try again.', 'danger');
        throw error;
    }
}

// Form Validation
function validateStudentForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!formData.email || !formData.email.includes('@')) {
        errors.push('Please enter a valid email address');
    }
    
    if (!formData.phone || formData.phone.length < 10) {
        errors.push('Please enter a valid phone number');
    }
    
    if (!formData.department) {
        errors.push('Please select a department');
    }
    
    if (!formData.year) {
        errors.push('Please select a year');
    }
    
    return errors;
}

function validateResultForm(formData) {
    const errors = [];
    
    if (!formData.student_id) {
        errors.push('Please select a student');
    }
    
    if (!formData.subject) {
        errors.push('Please select a subject');
    }
    
    if (!formData.marks || formData.marks < 0 || formData.marks > 100) {
        errors.push('Marks must be between 0 and 100');
    }
    
    return errors;
}

// Dashboard Functions
async function getDashboardStats() {
    try {
        const response = await apiCall('/dashboard/stats');
        return response;
    } catch (error) {
        showAlert('Failed to fetch dashboard stats.', 'danger');
        return {
            total_students: 0,
            total_results: 0,
            average_gpa: 0,
            pass_rate: 0
        };
    }
}

async function getRecentActivities() {
    try {
        const response = await apiCall('/dashboard/activities');
        return response;
    } catch (error) {
        showAlert('Failed to fetch recent activities.', 'danger');
        return [];
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});

// Export functions for use in other scripts
window.ExamSystem = {
    login,
    logout,
    checkAuth,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudent,
    getAllStudents,
    searchStudents,
    addResult,
    getResults,
    deleteResult,
    getDashboardStats,
    getRecentActivities,
    validateStudentForm,
    validateResultForm,
    showAlert,
    formatDate,
    departments,
    subjects,
    calculateGPA,
    getGrade,
    generateStudentId
}; 