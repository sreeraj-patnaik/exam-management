from flask import Blueprint, render_template, request, jsonify, flash, redirect, url_for
from flask_login import login_required, current_user
from app import db
# from app.models.student import Student  # TODO: Create Student model

students_bp = Blueprint('students', __name__)

@students_bp.route('/students')
@login_required
def students_list():
    return render_template('students.html')

@students_bp.route('/add-student')
@login_required
def add_student_page():
    return render_template('add-student.html')

# API Routes
@students_bp.route('/api/students', methods=['GET'])
@login_required
def get_students():
    # TODO: Implement get all students
    # This should return a list of all students
    return jsonify([])

@students_bp.route('/api/students/<int:student_id>', methods=['GET'])
@login_required
def get_student(student_id):
    # TODO: Implement get single student
    # This should return a single student object
    return jsonify({})

@students_bp.route('/api/students', methods=['POST'])
@login_required
def create_student():
    # TODO: Implement create student
    # This should create a new student and return the created object
    data = request.get_json()
    # Validate data
    # Create student
    # Return created student
    return jsonify({}), 201

@students_bp.route('/api/students/<int:student_id>', methods=['PUT'])
@login_required
def update_student(student_id):
    # TODO: Implement update student
    # This should update an existing student and return the updated object
    data = request.get_json()
    # Validate data
    # Update student
    # Return updated student
    return jsonify({})

@students_bp.route('/api/students/<int:student_id>', methods=['DELETE'])
@login_required
def delete_student(student_id):
    # TODO: Implement delete student
    # This should delete a student
    # Return success message
    return jsonify({'message': 'Student deleted successfully'})

@students_bp.route('/api/students/search')
@login_required
def search_students():
    # TODO: Implement search students
    # This should search students by name, ID, or department
    query = request.args.get('q', '')
    # Search students
    # Return filtered results
    return jsonify([]) 