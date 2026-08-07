import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const token = localStorage.getItem('admin_token');

  // If there's no token, redirect to login page
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  // If token exists, render the child routes (the dashboard Layout)
  return <Outlet />;
};

export default ProtectedRoute;
