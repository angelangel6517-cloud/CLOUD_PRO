from flask import Blueprint, jsonify
from models.threat_model import Threat

alerts_bp = Blueprint("alerts", __name__)

@alerts_bp.route("/", methods=["GET"])
def get_alerts():

    threats = Threat.query.order_by(
        Threat.created_at.desc()
    ).all()

    alerts = []

    for threat in threats:

        alerts.append({
            "id": threat.id,
            "title": threat.threat_name,
            "severity": threat.severity,
            "status": threat.status,
            "time": threat.created_at.strftime("%d %b %Y %I:%M %p")
        })

    return jsonify(alerts)