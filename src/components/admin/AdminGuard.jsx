'use client';

import { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function AdminGuard({ children }) {
  const { user, authLoading, isAdmin } = useAuth();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      window.location.replace('/login?redirect=/admin');
    } else if (!isAdmin) {
      window.location.replace('/account');
    }
  }, [authLoading, user, isAdmin]);

  if (authLoading || !user || !isAdmin) {
    return null;
  }

  return children;
}
