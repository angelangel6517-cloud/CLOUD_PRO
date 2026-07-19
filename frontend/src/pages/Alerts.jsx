import React, { useEffect, useState } from "react";
import "../styles/Alerts.css";

function Alerts() {

    const role = localStorage.getItem("role");

    const [alerts, setAlerts] = useState([]);

    const loadAlerts = () => {

        fetch("http://localhost:5000/api/alerts")

            .then(res => res.json())

            .then(data => setAlerts(data))

            .catch(err => console.log(err));

    };

    useEffect(() => {

        loadAlerts();

        const interval = setInterval(loadAlerts, 5000);

        return () => clearInterval(interval);

    }, []);

    const liveAlerts = alerts.filter(
        alert => alert.status === "Active"
    );

    return (

        <div className="alerts-container">

            <div className="alerts-header">

                <h2>🚨 Security Alerts</h2>

                <p>

                    Role: <b>{role}</b>

                </p>

            </div>

            <div className="live-alerts">

                <div className="section-title">

                    🔴 Live Alerts

                </div>

                {liveAlerts.length === 0 ? (

                    <p>No active alerts.</p>

                ) : (

                    liveAlerts.map(alert => (

                        <div
                            key={alert.id}
                            className={`alert-card ${alert.severity.toLowerCase()}`}
                        >

                            <div>

                                <h3>{alert.title}</h3>

                                <p>{alert.description}</p>

                            </div>

                            <div className="alert-right">

                                <span>{alert.severity}</span>

                                <small>{alert.time}</small>

                            </div>

                        </div>

                    ))

                )}

            </div>

            <div className="history-section">

                <div className="section-title">

                    📜 Alert History

                </div>

                <table>

                    <thead>

                        <tr>

                            <th>Threat</th>

                            <th>Severity</th>

                            <th>Status</th>

                            <th>Time</th>

                        </tr>

                    </thead>

                    <tbody>

                        {alerts.map(alert => (

                            <tr key={alert.id}>

                                <td>{alert.title}</td>

                                <td>{alert.severity}</td>

                                <td>{alert.status}</td>

                                <td>{alert.time}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Alerts;