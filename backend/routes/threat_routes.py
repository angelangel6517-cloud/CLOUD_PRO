from flask import Blueprint, jsonify, request
from models.threat_model import Threat
from models.user_model import db

threat_bp = Blueprint("threat", __name__)

# =========================
# GET ALL THREATS
# =========================
@threat_bp.route("/", methods=["GET"])
def get_threats():

    threats = Threat.query.all()

    return jsonify([
        {
            "id": threat.id,
            "name": threat.threat_name,
            "severity": threat.severity,
            "status": threat.status
        }
        for threat in threats
    ])


# =========================
# ADD NEW THREAT
# =========================
@threat_bp.route("/", methods=["POST"])
def add_threat():

    data = request.get_json()

    threat = Threat(
        threat_name=data["threat_name"],
        severity=data["severity"],
        status=data["status"]
    )

    db.session.add(threat)
    db.session.commit()

    return jsonify({
        "message": "Threat added successfully"
    }), 201


# =========================
# UPDATE THREAT
# =========================
@threat_bp.route("/<int:id>", methods=["PUT"])
def update_threat(id):

    threat = Threat.query.get(id)

    if not threat:
        return jsonify({
            "message": "Threat not found"
        }), 404

    data = request.get_json()

    threat.threat_name = data.get(
        "threat_name",
        threat.threat_name
    )

    threat.severity = data.get(
        "severity",
        threat.severity
    )

    threat.status = data.get(
        "status",
        threat.status
    )

    db.session.commit()

    return jsonify({
        "message": "Threat updated successfully"
    })


# =========================
# DELETE THREAT
# =========================
@threat_bp.route("/<int:id>", methods=["DELETE"])
def delete_threat(id):

    threat = Threat.query.get(id)

    if not threat:
        return jsonify({
            "message": "Threat not found"
        }), 404

    db.session.delete(threat)
    db.session.commit()

    return jsonify({
        "message": "Threat deleted successfully"
    })


# =========================
# GET SINGLE THREAT
# =========================
@threat_bp.route("/<int:id>", methods=["GET"])
def get_single_threat(id):

    threat = Threat.query.get(id)

    if not threat:
        return jsonify({
            "message": "Threat not found"
        }), 404

    return jsonify({
        "id": threat.id,
        "name": threat.threat_name,
        "severity": threat.severity,
        "status": threat.status
    })