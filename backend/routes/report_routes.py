from flask import Blueprint, jsonify
from models.threat_model import Threat

report_bp = Blueprint("report", __name__)

@report_bp.route("/", methods=["GET"])
def get_reports():

    total = Threat.query.count()

    active = Threat.query.filter_by(
        status="Active"
    ).count()

    resolved = Threat.query.filter_by(
        status="Resolved"
    ).count()

    critical = Threat.query.filter_by(
        severity="Critical"
    ).count()

    return jsonify({
        "total": total,
        "active": active,
        "resolved": resolved,
        "critical": critical
    })