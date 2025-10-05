// Main JavaScript for Exam Management System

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
function addStudent(studentData) {
    const student = {
        id: generateStudentId(),
        ...studentData,
        createdAt: new Date().toISOString(),
        status: 'active'
    };
    
    students.push(student);
    saveStudents();
    showAlert('Student added successfully!', 'success');
    return student;
}

function updateStudent(studentId, updatedData) {
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
        students[index] = { ...students[index], ...updatedData };
        saveStudents();
        showAlert('Student updated successfully!', 'success');
        return true;
    }
    return false;
}

function deleteStudent(studentId) {
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
        students.splice(index, 1);
        saveStudents();
        showAlert('Student deleted successfully!', 'success');
        return true;
    }
    return false;
}

function getStudent(studentId) {
    return students.find(s => s.id === studentId);
}

function getAllStudents() {
    return students;
}

function searchStudents(query) {
    return students.filter(student => 
        student.name.toLowerCase().includes(query.toLowerCase()) ||
        student.studentId.toLowerCase().includes(query.toLowerCase()) ||
        student.department.toLowerCase().includes(query.toLowerCase())
    );
}

// Data Persistence
function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

function loadStudents() {
    const saved = localStorage.getItem('students');
    if (saved) {
        students = JSON.parse(saved);
    }
}

// Results Management Functions
function addResult(resultData) {
    const result = {
        id: Date.now().toString(),
        ...resultData,
        gpa: calculateGPA(resultData.marks),
        grade: getGrade(resultData.marks),
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    const results = JSON.parse(localStorage.getItem('results') || '[]');
    results.push(result);
    localStorage.setItem('results', JSON.stringify(results));
    
    showAlert('Result added successfully!', 'success');
    return result;
}

function getResults(studentId = null) {
    const results = JSON.parse(localStorage.getItem('results') || '[]');
    if (studentId) {
        return results.filter(r => r.studentId === studentId);
    }
    return results;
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
    
    if (!formData.studentId) {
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

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    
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
    validateStudentForm,
    validateResultForm,
    showAlert,
    formatDate,
    departments,
    subjects,
    calculateGPA,
    getGrade
}; 