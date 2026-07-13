from app import app
from models.user_model import User, db

with app.app_context():

    # Admin
    admin = User.query.filter_by(email="admin@gmail.com").first()

    if not admin:
        admin = User(
            name="Admin",
            email="admin@gmail.com",
            role="admin"
        )
        admin.set_password("admin123")

        db.session.add(admin)

    # User
    user = User.query.filter_by(email="user@gmail.com").first()

    if not user:
        user = User(
            name="User",
            email="user@gmail.com",
            role="user"
        )
        user.set_password("user123")

        db.session.add(user)

    db.session.commit()

    print("✅ Admin and User created successfully")