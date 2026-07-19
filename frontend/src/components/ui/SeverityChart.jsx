import React, { useEffect, useState } from "react";
import "../../styles/charts.css";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function SeverityChart() {

  const [data, setData] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/api/dashboard/stats")
      .then(res => res.json())
      .then(stats => {

        setData([
          {
            name: "Total",
            value: stats.total
          },
          {
            name: "Active",
            value: stats.active
          },
          {
            name: "Resolved",
            value: stats.resolved
          },
          {
            name: "Critical",
            value: stats.critical
          }
        ]);

      })
      .catch(err => console.log(err));

  }, []);

  return (

    <div className="chart-box">

      <h3>Threat Summary</h3>

      <ResponsiveContainer width="100%" height={280}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#3b82f6"
            radius={[6,6,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}

export default SeverityChart;