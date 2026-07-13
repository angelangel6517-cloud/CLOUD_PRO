import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../../styles/Layout.css";

function Layout() {
  return (
    <div className="layout">
      <Navbar />

      <div className="main-section">
        <Sidebar />

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;