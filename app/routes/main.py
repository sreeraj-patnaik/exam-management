from flask import Blueprint, render_template, jsonify
from flask_login import login_required, current_user

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    return render_template('index.html')

@main_bp.route('/dashboard')
@login_required
def dashboard():
    return render_template('dashboard.html')

@main_bp.route('/api/dashboard/stats')
@login_required
def dashboard_stats():
    # TODO: Implement dashboard statistics
    # This should return:
    # {
    #     'total_students': count,
    #     'total_results': count,
    #     'average_gpa': float,
    #     'pass_rate': float
    # }
    return jsonify({
        'total_students': 0,
        'total_results': 0,
        'average_gpa': 0.0,
        'pass_rate': 0.0
    })

@main_bp.route('/api/dashboard/activities')
@login_required
def dashboard_activities():
    # TODO: Implement recent activities
    # This should return a list of recent activities
    return jsonify([]) 