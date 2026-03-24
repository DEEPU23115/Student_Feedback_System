# Student Feedback System

A complete full-stack web application designed to collect and manage student feedback on courses and teachers.

## Features
- **Modern UI**: Built with Bootstrap 5 for a responsive and premium feel.
- **Form Validation**: Real-time and submission-time validation using jQuery.
- **Data Persistence**: Stores submissions in an SQLite database.
- **Admin View**: A dedicated dashboard to view all feedback entries in a structured table.

## Technologies Used
- **HTML5**: Semantic structure.
- **Bootstrap 5**: Styling and responsive layout.
- **JavaScript & jQuery**: Frontend interactivity and validation.
- **Flask (Python)**: Backend routing and logic.
- **SQLite**: Lightweight database storage.

## Project Structure
```text
project/
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
├── templates/
│   ├── index.html
│   ├── feedback.html
│   ├── success.html
│   └── view_feedback.html
├── app.py
├── requirements.txt
└── README.md
```

## Setup Instructions

### 1. Prerequisites
Ensure you have Python installed on your system.

### 2. Install Dependencies
Open your terminal in the project directory and run:
```bash
pip install -r requirements.txt
```

### 3. Run the Project
Start the Flask development server:
```bash
python app.py
```
The application will be available at `http://127.0.0.1:5000/`.

## Screenshots
*(Insert screenshots here)*

## Git Commands
To initialize and push the project to a remote repository:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <repo-url>
git push -u origin main
```
