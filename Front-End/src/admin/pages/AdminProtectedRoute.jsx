import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const AdminProtectedRoute = () => {
  const admin = sessionStorage.getItem("admin");

  return admin ? <Outlet /> : <Navigate to="/admin/login" />;
};

export default AdminProtectedRoute;