from flask import Blueprint
from models.threat_model import Threat

dashboard_bp = Blueprint("dashboard", __name__)

@dashboard_bp.route("/stats", methods=["GET"])
def get_stats():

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

    return {
        "total": total,
        "active": active,
        "resolved": resolved,
        "critical": critical
    }