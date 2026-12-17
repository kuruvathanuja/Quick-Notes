Quick Notes

Quick Notes is a simple web application that allows users to write and save notes. It is useful for anyone who wants to store short notes easily.

![Screenshot](screenshot.png)

Built with

Python, Flask, SQLite, HTML, CSS, JavaScript (fetch)

Run it on your computer

Requirements: Python 3.10 or newer.

Windows

python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py

macOS / Linux

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py

Open http://127.0.0.1:5000

API

Method| Path| What it does
GET| "/notes"| Returns all notes, newest first
POST| "/notes"| Saves a note using "{"text": "..."}"

How I tested it

I ran "python check_notes.py" in another terminal while the server was running.

All tests passed successfully: 7 passed, 0 failed.

I also tested the application after restarting the server. The saved notes were still available: 2 passed, 0 failed.

Project structure

app.py
check_notes.py
requirements.txt
notes.db
static/
    index.html
    app.js
    style.css

What I learned

- How to create a Flask web application.
- How to build GET and POST API routes.
- How to store notes using SQLite.
- How to connect HTML and JavaScript with a Flask backend.
- How to test APIs and check data persistence.

Credits

Created as a beginner learning project using Python, Flask, SQLite, HTML, CSS and JavaScript.
