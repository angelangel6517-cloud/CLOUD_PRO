import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/Sidebar.css";

function Sidebar() {

  return (
    <div className="sidebar">

      <div className="sidebar-title">
        ☁ Control Panel
      </div>

      <NavLink to="/dashboard">
        📊 Dashboard
      </NavLink>

      <NavLink to="/threats">
        🚨 Threats
      </NavLink>

      <NavLink to="/alerts">
        🔔 Alerts
      </NavLink>

      <NavLink to="/reports">
        📈 Reports
      </NavLink>

      <NavLink to="/profile">
        👤 Profile
      </NavLink>

    </div>
  );
}

export default Sidebar;