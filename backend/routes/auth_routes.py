from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from models.user_model import User

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email, password=password).first()

    if user:
        access_token = create_access_token(identity=user.email)

        return jsonify({
            "message": "Login successful",
            "token": access_token,
            "role": user.role,
            "name": user.name
        }), 200

    return jsonify({
        "message": "Invalid email or password"
    }), 401