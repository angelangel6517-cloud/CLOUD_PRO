from models.user_model import db

class Threat(db.Model):
    __tablename__ = "threats"

    id = db.Column(db.Integer, primary_key=True)
    threat_name = db.Column(db.String(100))
    severity = db.Column(db.String(20))
    status = db.Column(db.String(20))