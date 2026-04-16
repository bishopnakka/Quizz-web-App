import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, roleRequired }) => {
  const { user, isLoggedIn } = useSelector((state) => state.auth);

  // 1. If not logged in at all, go to login
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  // 2. If logged in but doesn't have the right role, go to user page
  if (roleRequired && user.role !== roleRequired) {
    return <Navigate to="/" />;
  }

  // 3. If everything is fine, show the page (children)
  return children;
};

export default ProtectedRoute;
