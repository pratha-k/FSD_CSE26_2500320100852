import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ role, children }) {
  const { isAuthenticated, currentUser } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !currentUser) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname, preferredRole: role }}
        replace
      />
    );
  }

  if (role && currentUser.role !== role) {
    const fallback =
      currentUser.role === 'recruiter' ? '/recruiter/dashboard' : '/student/dashboard';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
