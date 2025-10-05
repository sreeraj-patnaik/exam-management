#!/usr/bin/env python3
"""
Setup script for Exam Management System Flask Backend
"""

import os
import sys

def create_upload_directories():
    """Create necessary upload directories"""
    directories = [
        'app/static/uploads',
        'app/static/uploads/students',
        'app/static/uploads/results'
    ]
    
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
        print(f"✅ Created directory: {directory}")

def check_dependencies():
    """Check if required packages are installed"""
    required_packages = [
        'flask',
        'flask-sqlalchemy', 
        'flask-login',
        'werkzeug'
    ]
    
    missing_packages = []
    
    for package in required_packages:
        try:
            __import__(package.replace('-', '_'))
            print(f"✅ {package} is installed")
        except ImportError:
            missing_packages.append(package)
            print(f"❌ {package} is missing")
    
    if missing_packages:
        print(f"\n📦 Install missing packages:")
        print(f"pip install {' '.join(missing_packages)}")
        return False
    
    return True

def initialize_database():
    """Initialize the database"""
    try:
        from app import create_app, db
        from app.models.user import User
        
        app = create_app()
        with app.app_context():
            db.create_all()
            
            # Create admin user if not exists
            admin_user = User.query.filter_by(username='admin').first()
            if not admin_user:
                admin_user = User(username='admin', name='Administrator', role='admin')
                admin_user.set_password('admin123')
                db.session.add(admin_user)
                db.session.commit()
                print("✅ Admin user created (username: admin, password: admin123)")
            else:
                print("✅ Admin user already exists")
                
        print("✅ Database initialized successfully!")
        return True
        
    except Exception as e:
        print(f"❌ Database initialization failed: {e}")
        return False

def main():
    print("🚀 Setting up Exam Management System Flask Backend")
    print("=" * 50)
    
    # Check dependencies
    print("\n📦 Checking dependencies...")
    if not check_dependencies():
        print("\n❌ Please install missing dependencies and run setup again.")
        sys.exit(1)
    
    # Create upload directories
    print("\n📁 Creating upload directories...")
    create_upload_directories()
    
    # Initialize database
    print("\n🗄️ Initializing database...")
    if not initialize_database():
        print("\n❌ Database initialization failed. Please check the error above.")
        sys.exit(1)
    
    print("\n" + "=" * 50)
    print("✅ Setup completed successfully!")
    print("\n🎯 Next steps:")
    print("1. Run the application: python app.py")
    print("2. Open http://localhost:5000 in your browser")
    print("3. Login with: admin / admin123")
    print("4. Start implementing the backend features!")
    print("\n📚 Read FLASK_BACKEND_README.md for implementation guide")

if __name__ == "__main__":
    main() 