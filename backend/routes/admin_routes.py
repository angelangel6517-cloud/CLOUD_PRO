from flask import Blueprint, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.user_model import User

admin_bp = Blueprint("admin", __name__)


@admin_bp.route("/dashboard", methods=["GET"])
@jwt_required()
def admin_dashboard():

    current_user = get_jwt_identity()

    if current_user["role"] != "admin":
        return jsonify({"message": "Access denied"}), 403

    return jsonify({
        "message": "Welcome Admin",
        "admin": current_user
    })


@admin_bp.route("/users", methods=["GET"])
@jwt_required()
def get_users():

    current_user = get_jwt_identity()

    if current_user["role"] != "admin":
        return jsonify({"message": "Access denied"}), 403

    user_model = User(current_app.db)

    users = user_model.get_all_users()

    for user in users:
        user["_id"] = str(user["_id"])

    return jsonify(users)