from flask import Blueprint, request, jsonify
from .models import Task
from .database import db
from .schemas import task_schema, tasks_schema
from .models import User
from flask_bcrypt import Bcrypt

bcrypt = Bcrypt()

bp = Blueprint("routes", __name__)

# Signup
@bp.route("/signup", methods=["POST"])
def signup():
    data = request.json

    hashed_password = bcrypt.generate_password_hash(data["password"]).decode("utf-8")

    user = User(username=data["username"], password=hashed_password)

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "User created"})

# Login
@bp.route("/login", methods=["POST"])
def login():
    data = request.json

    user = User.query.filter_by(username=data["username"]).first()

    if user and bcrypt.check_password_hash(user.password, data["password"]):
        return jsonify({"message": "Login successful", "user_id": user.id})
    
    return jsonify({"message": "Invalid credentials"}), 401



@bp.route("/tasks", methods=["GET"])
def get_tasks():
    tasks = Task.query.all()
    return tasks_schema.jsonify(tasks)

@bp.route("/tasks", methods=["POST"])
def create_task():
    data = request.json
    new_task = Task(title=data["title"])
    db.session.add(new_task)
    db.session.commit()
    return task_schema.jsonify(new_task)

@bp.route("/tasks/<int:id>", methods=["PUT"])
def update_task(id):
    task = Task.query.get(id)
    data = request.json
    task.completed = data["completed"]
    db.session.commit()
    return task_schema.jsonify(task)

@bp.route("/")
def home():
    return {"message": "Task Manager API Running 🚀"}

@bp.route("/tasks/<int:id>", methods=["DELETE"])
def delete_task(id):
    task = Task.query.get(id)
    db.session.delete(task)
    db.session.commit()
    return jsonify({"message": "Deleted"})