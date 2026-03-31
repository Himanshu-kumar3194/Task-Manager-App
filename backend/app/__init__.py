from flask import Flask
from .database import db
from .schemas import ma
from flask_cors import CORS
from .routes import bp
from flask_bcrypt import Bcrypt

bcrypt = Bcrypt()

def create_app():
    app = Flask(__name__)

    # Config
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///tasks.db"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # Init extensions
    db.init_app(app)
    ma.init_app(app)
    bcrypt.init_app(app)
    CORS(app)

    # Register routes
    app.register_blueprint(bp)

    # Create DB
    with app.app_context():
        db.create_all()

    return app