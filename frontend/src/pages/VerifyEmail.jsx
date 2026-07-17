import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { FiMail, FiRefreshCw } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AuthLayout from '../layouts/AuthLayout.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';

/**
 * Email verification gate. Shown after signup until the user confirms their
 * email. Offers "resend" and "refresh status"; once verified, forwards to the
 * profile. Only reachable while authenticated and unverified.
 */
export default function VerifyEmail() {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated, isEmailVerified, resendVerification, refreshVerification, logout } =
    useAuth();
  const [resending, setResending] = useState(false);
  const [checking, setChecking] = useState(false);

  if (!isLoading && !isAuthenticated) return <Navigate to="/login" replace />;
  if (!isLoading && isEmailVerified) return <Navigate to="/profile" replace />;

  const handleResend = async () => {
    setResending(true);
    try {
      await resendVerification();
      toast.success('Verification email sent.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setResending(false);
    }
  };

  const handleRefresh = async () => {
    setChecking(true);
    try {
      const verified = await refreshVerification();
      if (verified) {
        toast.success('Email verified!');
        navigate('/profile', { replace: true });
      } else {
        toast('Not verified yet. Please click the link in your email.', { icon: '📩' });
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setChecking(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <AuthLayout title="Verify your email" subtitle="One quick step before you continue.">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <FiMail size={28} />
        </div>
        <p className="text-sm text-slate-600">
          We sent a verification link to{' '}
          <span className="font-semibold text-slate-800">{user?.email ?? 'your email'}</span>. Click
          it, then refresh your status below.
        </p>

        <div className="mt-6 space-y-3">
          <Button variant="primary" className="w-full" loading={checking} onClick={handleRefresh}>
            <FiRefreshCw size={16} />
            I&apos;ve verified — refresh status
          </Button>
          <Button variant="outline" className="w-full" loading={resending} onClick={handleResend}>
            Resend verification email
          </Button>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-5 text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          Sign out
        </button>
      </div>
    </AuthLayout>
  );
}
