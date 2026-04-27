import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

interface Props {
  children: React.ReactNode;
}

export default function OwnerRoute({ children }: Props) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) return <Navigate to="/login?redirect=/owner" replace />;
  if (user?.role !== 'owner') return <Navigate to="/" replace />;

  return <>{children}</>;
}
