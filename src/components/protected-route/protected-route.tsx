import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

type TProtectedRouteProps = {
  children: React.ReactElement;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute: React.FC<TProtectedRouteProps> = ({
  children,
  onlyUnAuth = false
}) => {
  const location = useLocation();

  if (onlyUnAuth) {
  }

  return children;
};
