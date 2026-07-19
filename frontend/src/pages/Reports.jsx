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

  const [incidentReport, setIncidentReport] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/reports/")
      .then((res) => res.json())
      .then((data) => {
        setReport(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // View Report (AI)
  const viewReport = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/incident-report",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(report),
        }
      );

      const data = await response.json();

      if (data.report) {
        setIncidentReport(data.report);
      } else {
        setIncidentReport("Unable to generate report.");
      }
    } catch (error) {
      console.error(error);
      setIncidentReport("Unable to connect to AI.");
    }
  };

  // Download Report
  const downloadReport = () => {
    const content = `
Cloud Security Threat Detection System

Security Report

Total Threats : ${report.total}
Active Threats : ${report.active}
Resolved Threats : ${report.resolved}
Critical Threats : ${report.critical}

---------------------------------------

Security Incident Report

${incidentReport}
`;

    const blob = new Blob([content], {
      type: "text/plain",
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "Security_Report.txt";

    link.click();
  };
    return (
    <div className="reports-container">

      <div className="reports-header">
        <h2>📊 Security Reports</h2>
        <p>
          Role: <b>{role}</b>
        </p>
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

      <div
        className="report-card"
        style={{ marginTop: "30px" }}
      >

        <h3>📝 Security Incident Report</h3>

        <button
          onClick={viewReport}
          style={{ marginTop: "10px" }}
        >
          View Report
        </button>

        {incidentReport && (
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "#f5f5f5",
              borderRadius: "8px",
              whiteSpace: "pre-wrap",
            }}
          >
            {incidentReport}
          </div>
        )}

        {incidentReport && (
          <button
            onClick={downloadReport}
            style={{
              marginTop: "20px",
            }}
          >
            📥 Download Report
          </button>
        )}

      </div>

    </div>
  );
}

export default Reports;