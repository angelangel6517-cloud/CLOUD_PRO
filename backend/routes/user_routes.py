from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

user_bp = Blueprint("user", __name__)


@user_bp.route("/dashboard", methods=["GET"])
@jwt_required()
def user_dashboard():

    current_user = get_jwt_identity()

    return jsonify({
        "message": "Welcome User",
        "user": current_user
    })


@user_bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():

    current_user = get_jwt_identity()

    return jsonify({
        "id": current_user["id"],
        "role": current_user["role"]
    })