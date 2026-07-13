import React, { useEffect, useState } from "react";
import "../styles/Reports.css";

function Reports() {
  const role = localStorage.getItem("role");

  const [report, setReport] = useState({
    total: 0,
    active: 0,
    resolved: 0,
    critical: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/reports/")
      .then((res) => res.json())
      .then((data) => {
        setReport(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h2>📊 Security Reports</h2>
        <p>Role: <b>{role}</b></p>
      </div>

      <div className="report-grid">

        <div className="report-card">
          <h3>Total Threats</h3>
          <p>{report.total}</p>
        </div>

        <div className="report-card">
          <h3>Active Threats</h3>
          <p>{report.active}</p>
        </div>

        <div className="report-card">
          <h3>Resolved Threats</h3>
          <p>{report.resolved}</p>
        </div>

        <div className="report-card">
          <h3>Critical Threats</h3>
          <p>{report.critical}</p>
        </div>

      </div>
    </div>
  );
}

export default Reports;