# Exam Management System

A comprehensive web-based examination management system for educational institutions. Built with modern web technologies and designed for easy student and result management.

## Features

### 🎓 Student Management
- Add new students with comprehensive information
- Upload student photos (optional)
- Auto-select subjects based on department and year
- Edit and update student information
- Search and filter students
- View detailed student profiles

### 📊 Results Management
- Upload individual results with grade calculation
- Bulk upload results via CSV files
- Automatic GPA and grade calculation
- Track exam types (Mid Term, Final Term, etc.)
- View recent results and performance

### 📈 Dashboard & Analytics
- Real-time statistics and metrics
- Recent activities tracking
- Quick overview of system status
- Performance indicators

### 🔐 Authentication & Security
- Secure login system
- User session management
- Role-based access control

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5.3.0
- **Icons**: Font Awesome 6.4.0
- **Storage**: LocalStorage (for demo purposes)
- **Responsive Design**: Mobile-first approach

## File Structure

```
Exam_Management_System/
├── index.html                 # Landing page
├── static/
│   ├── css/
│   │   └── style.css         # Custom styles
│   ├── js/
│   │   └── main.js           # Main JavaScript functionality
│   ├── images/
│   │   └── default-avatar.png # Default student avatar
│   └── uploads/
│       └── students/         # Student photo uploads
├── templates/
│   ├── login.html            # Login page
│   ├── dashboard.html        # Main dashboard
│   ├── add-student.html      # Add student form
│   ├── students.html         # Students list
│   └── upload-results.html   # Results upload
├── data/                     # Data storage (for future backend)
└── README.md                 # This file
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation
1. Download or clone the repository
2. Open `index.html` in your web browser
3. Navigate to the login page
4. Use demo credentials: `admin` / `admin123`

### Usage

#### Adding Students
1. Login to the system
2. Navigate to "Add Student"
3. Fill in student information
4. Upload photo (optional)
5. Submit the form

#### Uploading Results
1. Navigate to "Upload Results"
2. Choose single entry or bulk upload
3. For single entry: Select student and subject, enter marks
4. For bulk upload: Download template, fill CSV, upload file

#### Managing Students
1. Navigate to "Students"
2. Use search and filters to find students
3. View, edit, or delete student records
4. View detailed student profiles

## Demo Credentials

- **Username**: admin
- **Password**: admin123

## Features in Detail

### Student Information
- Full name and student ID
- Email and phone number
- Department and year
- Date of birth and gender
- Address and emergency contact
- Blood group
- Profile photo

### Result Management
- Automatic grade calculation (A+ to F)
- GPA calculation (0.0 to 4.0)
- Multiple exam types
- Semester tracking
- Remarks and notes

### Departments & Subjects
- Computer Science
- Information Technology
- Electronics & Communication
- Mechanical Engineering
- Civil Engineering
- Electrical Engineering
- Business Administration
- Commerce
- Arts
- Science

Each department has predefined subjects for each year.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

- [ ] Backend integration (Node.js/Python)
- [ ] Database storage (MySQL/PostgreSQL)
- [ ] User roles and permissions
- [ ] Email notifications
- [ ] Report generation (PDF)
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] API endpoints
- [ ] Data export/import
- [ ] Backup and restore

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For support or questions, please create an issue in the repository.

---

**Note**: This is a frontend-only demo version. For production use, implement proper backend services and database storage. 