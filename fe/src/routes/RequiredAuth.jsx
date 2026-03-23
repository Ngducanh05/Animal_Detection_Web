import React from 'react';
import { useOktaAuth } from '@okta/okta-react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export const RequiredAuth = () => {
  const { authState } = useOktaAuth();
  const location = useLocation();

  if (!authState) return <div>Loading...</div>;

  if (!authState.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};