from flask import Flask
from flask_cors import CORS
from config import Config

from models.user_model import db

from routes.auth_routes import auth_bp
from routes.threat_routes import threat_bp
from routes.dashboard_routes import dashboard_bp
from routes.report_routes import report_bp
from flask_jwt_extended import JWTManager


app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "YOUR_SECRET_KEY_HERE"
jwt=JWTManager(app)

app.config.from_object(Config)

db.init_app(app)

CORS(app)

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(threat_bp, url_prefix="/api/threats")
app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
app.register_blueprint(report_bp, url_prefix="/api/reports")

if __name__ == "__main__":
    app.run(debug=True)