import React from "react";
import "../../styles/charts.css";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function RiskChart() {
  const data = [
    { name: "Mon", risk: 30 },
    { name: "Tue", risk: 45 },
    { name: "Wed", risk: 20 },
    { name: "Thu", risk: 60 },
    { name: "Fri", risk: 40 },
  ];

  return (
    <div className="chart-box">
      <h3>System Risk Score Trend</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="risk" stroke="#3b82f6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RiskChart;