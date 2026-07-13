import React from "react";
import "../../styles/charts.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function SeverityChart() {
  const role = localStorage.getItem("role");

  const data = [
    { level: "Critical", count: role === "admin" ? 12 : 2 },
    { level: "High", count: role === "admin" ? 24 : 5 },
    { level: "Medium", count: role === "admin" ? 45 : 14 },
    { level: "Low", count: role === "admin" ? 80 : 30 },
  ];

  return (
    <div className="chart-box">
      <h3>Threat Severity Breakdown</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="level" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SeverityChart;