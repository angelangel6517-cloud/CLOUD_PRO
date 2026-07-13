@app.route('/login', methods=['POST'])
def login():
    email = request.form['email']
    password = request.form['password']

    cur.execute(
        "SELECT * FROM users WHERE email=%s AND password=%s",
        (email, password)
    )

    user = cur.fetchone()

    if user:
        if user[3] == "admin":
            return "Admin Dashboard"
        else:
            return "User Dashboard"
    else:
        return "Invalid login"