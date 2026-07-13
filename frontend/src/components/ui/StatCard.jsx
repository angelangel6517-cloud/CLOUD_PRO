import React from "react";
import "../../styles/StatCard.css";

function StatCard({ title, value, type }) {
  return (
    <div className={`stat-card card-${type}`}>
      <div className="stat-info">
        <h3>{title}</h3>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}

export default StatCard;