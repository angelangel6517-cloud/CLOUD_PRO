import React, { useEffect, useState } from "react";
import ChartSection from "../components/ui/ChartSection";
import StatCard from "../components/ui/StatCard";
import "../styles/Dashboard.css";

function Dashboard() {

  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    resolved: 0,
    critical: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/stats")
      .then((response) => response.json())
      .then((data) => {
        setStats(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  // ==========================
  // Dynamic Security Score
  // ==========================

  const calculateSecurityScore = () => {

    let score = 100;

    score -= stats.active * 3;

    score -= stats.critical * 8;

    score += stats.resolved * 1.5;

    if (score > 100) score = 100;

    if (score < 0) score = 0;

    return Math.round(score);

  };

  const securityScore = calculateSecurityScore();

  const getSecurityStatus = () => {

    if (securityScore >= 90)
      return "Excellent Protection";

    if (securityScore >= 75)
      return "Good Protection";

    if (securityScore >= 60)
      return "Moderate Risk";

    return "High Risk";

  };

  const getProgressColor = () => {

    if (securityScore >= 90)
      return "#22c55e";

    if (securityScore >= 75)
      return "#38bdf8";

    if (securityScore >= 60)
      return "#facc15";

    return "#ef4444";

  };
  
  const currentTime = new Date().toLocaleString();

  return (

    <div className="dashboard-container">
      

<div className="dashboard-header">

    <div>

        <h2>☁ Cloud Security Dashboard</h2>

        <p className="welcome-text">

            Welcome back, <b>{name}</b>

        </p>

        <small className="header-subtitle">

            Monitor and protect your cloud infrastructure in real time.

        </small>

    </div>

</div>
<div className="stats-grid">
  <StatCard title="Total Threats" value={stats.total} type="total" />
  <StatCard title="Active Threats" value={stats.active} type="danger" />
  <StatCard title="Resolved Threats" value={stats.resolved} type="success" />
  <StatCard title="Critical Threats" value={stats.critical} type="critical" />
</div>



      <ChartSection />
            {/* ==========================
          Security Score
      ========================== */}
<div className="dashboard-bottom">

  <div className="security-score">

    <h3>🛡 Security Score</h3>

    <div
      className="score-circle"
      style={{
        borderColor: getProgressColor()
      }}
    >
      {securityScore}%
    </div>

    <h4
      style={{
        color: getProgressColor()
      }}
    >
      {getSecurityStatus()}
    </h4>

    <div className="progress-bar">
      <div
        className="progress"
        style={{
          width: `${securityScore}%`,
          background: getProgressColor()
        }}
      ></div>
    </div>

    <p>
      Overall cloud security health is calculated dynamically
      using active, resolved and critical threats.
    </p>

    <div
      style={{
        marginTop: "20px",
        textAlign: "center",
        color: "#94a3b8",
        fontSize: "14px"
      }}
    >
      <strong>Last Updated</strong>
      <br />
      {currentTime}
    </div>

  </div>

</div>
      {/* ==========================
          Dashboard Footer
      ========================== */}

      <footer className="dashboard-footer">

        <h3>☁ Cloud Security Threat Detection System</h3>

        <p>
          AI-Powered Cloud Threat Detection & Response Platform
        </p>

        <hr
          style={{
            margin: "15px 0",
            border: "1px solid #334155"
          }}
        />

        <p>
          Version <strong>1.0</strong>
        </p>

        <p>
          Developed by <strong>Angel</strong>
        </p>

        <p>
          © 2026 All Rights Reserved
        </p>

      </footer>

    </div>

  );

}

export default Dashboard;