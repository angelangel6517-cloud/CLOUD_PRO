import React, { useEffect, useState } from "react";
import "../../styles/charts.css";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#ef4444",
  "#22c55e",
  "#f59e0b"
];

function RiskChart() {

  const [data, setData] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/api/dashboard/stats")
      .then(res => res.json())
      .then(stats => {

        setData([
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

      <h3>Threat Distribution</h3>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );

}

export default RiskChart;