import React from "react";
import SeverityChart from "./SeverityChart";
import RiskChart from "./RiskChart";
import "../../styles/ChartSection.css";

function ChartSection() {
  const role = localStorage.getItem("role");

  return (
    <div className="chart-section-container">
      {role === "admin" ? (
        <>
          <SeverityChart />
          <RiskChart />
        </>
      ) : (
        <div className="full-width-chart">
          <RiskChart />
        </div>
      )}
    </div>
  );
}

export default ChartSection;