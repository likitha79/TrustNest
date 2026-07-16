import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import FullScreenLoader from '../ui/FullScreenLoader.jsx';

/**
 * Guards authenticated areas. Unauthenticated users are sent to /login (with
 * the intended path preserved); authenticated-but-unverified users are routed
 * to /verify-email so email verification is enforced before app access.
 */
export default function ProtectedRoute({ children, requireVerified = true }) {
  const { isLoading, isAuthenticated, isEmailVerified } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullScreenLoader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireVerified && !isEmailVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  return children;
}
