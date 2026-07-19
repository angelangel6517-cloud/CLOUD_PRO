from models.user_model import db
from datetime import datetime


class Threat(db.Model):

    __tablename__ = "threats"

    id = db.Column(db.Integer, primary_key=True)

    threat_name = db.Column(db.String(100), nullable=False)

    severity = db.Column(db.String(20), nullable=False)

    status = db.Column(db.String(20), nullable=False)

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def to_dict(self):
        return {
            "id": self.id,
            "threat_name": self.threat_name,
            "severity": self.severity,
            "status": self.status,
            "created_at": self.created_at.strftime("%d %b %Y %I:%M %p")
        }