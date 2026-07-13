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
        console.error("Error fetching dashboard stats:", error);
      });
  }, []);

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h2>☁ Cloud Security Dashboard</h2>
        <p>
          Welcome, <b>{name}</b> ({role})
        </p>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Threats" value={stats.total} type="total" />
        <StatCard title="Active Threats" value={stats.active} type="danger" />
        <StatCard title="Resolved" value={stats.resolved} type="success" />
        <StatCard title="Critical" value={stats.critical} type="critical" />
      </div>

      <ChartSection />

    </div>
  );
}

export default Dashboard;