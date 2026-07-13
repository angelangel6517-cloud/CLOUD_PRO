import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ❌ Not logged in → go to login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ❌ Role check (if roles are specified)
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // ✅ Allowed access
  return children;
}

export default ProtectedRoute;