import React, { useEffect, useState } from "react";
import "../styles/Profile.css";

function Profile() {

    const name = localStorage.getItem("name");
    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email") || "admin@example.com";

    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        reports: 0,
        ai: 12
    });

    useEffect(() => {

        fetch("http://localhost:5000/api/dashboard/stats")
            .then(res => res.json())
            .then(data => {

                setStats({

                    total: data.total,
                    active: data.active,
                    reports: data.resolved,
                    ai: 12

                });

            })
            .catch(err => console.log(err));

    }, []);

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    return (

        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-header">

                    <div className="profile-avatar">

                        {name ? name.charAt(0).toUpperCase() : "A"}

                    </div>

                    <h2>{name}</h2>

                    <p>

                        {role === "admin"
                            ? "Cloud Administrator"
                            : "Cloud User"}

                    </p>

                </div>

                <div className="profile-details">

                    <div className="detail-row">
                        <span>👤 Name</span>
                        <strong>{name}</strong>
                    </div>

                    <div className="detail-row">
                        <span>📧 Email</span>
                        <strong>{email}</strong>
                    </div>

                    <div className="detail-row">
                        <span>🛡 Role</span>
                        <strong>{role}</strong>
                    </div>

                    <div className="detail-row">
                        <span>🟢 Account Status</span>
                        <strong>Active</strong>
                    </div>

                </div>

                <h3 className="summary-title">
                    📊 Account Summary
                </h3>

                <div className="summary-grid">

                    <div className="summary-card">

                        <h4>Total Threats</h4>

                        <p>{stats.total}</p>

                    </div>

                    <div className="summary-card">

                        <h4>Active Threats</h4>

                        <p>{stats.active}</p>

                    </div>

                    <div className="summary-card">

                        <h4>Reports</h4>

                        <p>{stats.reports}</p>

                    </div>

                    <div className="summary-card">

                        <h4>AI Requests</h4>

                        <p>{stats.ai}</p>

                    </div>

                </div>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    🚪 Logout
                </button>

            </div>

        </div>

    );

}

export default Profile;