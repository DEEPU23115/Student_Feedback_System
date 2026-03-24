import sqlite3
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# Database initialization
def init_db():
    conn = sqlite3.connect('feedback.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            course TEXT NOT NULL,
            rating INTEGER NOT NULL,
            comments TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/feedback')
def feedback():
    return render_template('feedback.html')

@app.route('/submit', methods=['POST'])
def submit():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        course = request.form['course']
        rating = int(request.form['rating'])
        comments = request.form['comments']

        conn = sqlite3.connect('feedback.db')
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO feedback (name, email, course, rating, comments)
            VALUES (?, ?, ?, ?, ?)
        ''', (name, email, course, rating, comments))
        conn.commit()
        conn.close()

        return redirect(url_for('success'))

@app.route('/success')
def success():
    return render_template('success.html')

@app.route('/view')
def view_feedback():
    conn = sqlite3.connect('feedback.db')
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM feedback ORDER BY id DESC')
    feedbacks = cursor.fetchall()
    conn.close()
    
    total_feedbacks = len(feedbacks)
    avg_rating = 0
    if total_feedbacks > 0:
        avg_rating = sum(f[4] for f in feedbacks) / total_feedbacks
        avg_rating = round(avg_rating, 1)
        
    return render_template('view_feedback.html', feedbacks=feedbacks, total_feedbacks=total_feedbacks, avg_rating=avg_rating)

if __name__ == '__main__':
    init_db()
    app.run(debug=True, use_reloader=False)
