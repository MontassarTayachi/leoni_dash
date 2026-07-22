import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, requireRole }) {
  const { isAuthenticated, user, refreshProfile, logout } = useAuth();
  const location = useLocation();
  const [checking, setChecking] = React.useState(true);
  const [profile, setProfile] = React.useState(user);

  React.useEffect(() => {
    let mounted = true;

    async function validate() {
      if (!isAuthenticated) {
        if (mounted) {
          setChecking(false);
          setProfile(null);
        }
        return;
      }

      try {
        const me = await refreshProfile();
        if (mounted) {
          setProfile(me || null);
        }
      } catch {
        logout();
        if (mounted) {
          setProfile(null);
        }
      } finally {
        if (mounted) {
          setChecking(false);
        }
      }
    }

    validate();

    return () => {
      mounted = false;
    };
  }, [isAuthenticated, refreshProfile, logout, user]);

  if (checking) {
    return <div className="inline-check">Verification de session...</div>;
  }

  if (!isAuthenticated || !profile) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (requireRole && profile.role !== requireRole) {
    const redirectTo = profile.role === 'admin' ? '/admin' : '/user';
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
