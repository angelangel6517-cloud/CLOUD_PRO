import React, { useEffect, useState } from "react";
import "../styles/Alerts.css";

function Alerts() {
  const role = localStorage.getItem("role");

  const [alerts, setAlerts] = useState([]);

  // 🔥 Simulated real-time alerts
  useEffect(() => {
    const data = [
      { id: 1, message: "⚠ High CPU usage detected", level: "Medium" },
      { id: 2, message: "🚨 Multiple failed login attempts", level: "High" },
      { id: 3, message: "🔴 Possible DDoS attack detected", level: "Critical" },
      { id: 4, message: "🛡 Firewall blocked suspicious IP", level: "Low" },
    ];

    setAlerts(data);

    const interval = setInterval(() => {
      setAlerts((prev) => [
        {
          id: Date.now(),
          message: "⚡ Live threat detected in system",
          level: "High",
        },
        ...prev.slice(0, 5),
      ]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="alerts-container">

      <div className="alerts-header">
        <h2>🚨 Security Alerts</h2>
        <p>Role: <b>{role}</b></p>
      </div>

      <div className="alerts-list">

        {alerts.map((alert) => (
          <div key={alert.id} className={`alert-card ${alert.level.toLowerCase()}`}>
            <span>{alert.message}</span>
            <small>{alert.level}</small>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Alerts;