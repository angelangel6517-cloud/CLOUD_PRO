import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/Sidebar.css";

function Sidebar() {
  const role = localStorage.getItem("role");

  return (
    <div className="sidebar">
      <div className="sidebar-title">☁ Control Panel</div>

      <NavLink to="/dashboard">📊 Dashboard</NavLink>
      <NavLink to="/threats">🚨 Threats</NavLink>
      <NavLink to="/alerts">🔔 Alerts</NavLink>
      <NavLink to="/reports">📈 Reports</NavLink>
      <NavLink to="/profile">👤 Profile</NavLink>

      {role === "admin" && (
        <div className="admin-section">
          <p>ADMIN</p>
          <NavLink to="/reports">📊 System Logs</NavLink>
        </div>
      )}
    </div>
  );
}

export default Sidebar;