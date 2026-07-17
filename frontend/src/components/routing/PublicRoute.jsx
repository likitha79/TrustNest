import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import FullScreenLoader from '../ui/FullScreenLoader.jsx';

/**
 * For auth pages (login, signup). Authenticated users are redirected away —
 * verified users to their intended destination (or /profile), unverified users
 * to /verify-email.
 */
export default function PublicRoute({ children }) {
  const { isLoading, isAuthenticated, isEmailVerified } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullScreenLoader />;

  if (isAuthenticated) {
    if (!isEmailVerified) return <Navigate to="/verify-email" replace />;
    const destination = location.state?.from?.pathname ?? '/profile';
    return <Navigate to={destination} replace />;
  }

  return children;
}
