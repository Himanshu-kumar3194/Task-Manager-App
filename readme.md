# Task Manager App

## Overview
This is a full-stack Task Manager application built using React (frontend) and Flask (backend). It allows users to manage their daily tasks efficiently with authentication support.

---

## Features
- User Signup & Login
- Add new tasks
- Mark tasks as completed
- Delete tasks
- Display date, time, and day for each task
- Real-time UI updates (no page reload)
- Data stored using SQLite database

---

## Tech Stack

### Frontend
- React (Vite)
- Axios
- Bootstrap

### Backend
- Flask
- Flask-SQLAlchemy
- Flask-CORS
- SQLite

---

## Project Structure
task-manager/
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── api/
│ │ └── App.jsx
│
├── backend/
│ ├── app/
│ │ ├── models.py
│ │ ├── routes.py
│ │ ├── database.py
│ │ └── init.py
│ └── run.py


---

## Setup Instructions

### Backend

```bash
cd backend
pip install -r requirements.txt
python run.py

### Frontend

```bash
cd frontend
npm install
npm run dev
