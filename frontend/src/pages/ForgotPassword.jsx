import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { FiMail, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AuthLayout from '../layouts/AuthLayout.jsx';
import TextField from '../components/ui/TextField.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Forgot-password page. Sends a Firebase reset email. Always shows a success
 * state (even if the email is unknown) to avoid leaking which emails exist.
 */
export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth();
  const [sentTo, setSentTo] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async ({ email }) => {
    try {
      await requestPasswordReset(email);
      toast.success('Password reset email sent.');
      setSentTo(email);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle={sentTo ? undefined : 'Enter your email and we’ll send you a reset link.'}
      footer={
        <>
          Remembered it?{' '}
          <Link to="/login" className="font-semibold text-primary hover:text-primary-light">
            Back to login
          </Link>
        </>
      }
    >
      {sentTo ? (
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary-dark">
            <FiCheckCircle size={28} />
          </div>
          <p className="text-sm text-slate-600">
            If an account exists for <span className="font-semibold text-slate-800">{sentTo}</span>,
            a password reset link is on its way. Check your inbox and spam folder.
          </p>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => setSentTo(null)}
          >
            Send to a different email
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <TextField
            id="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required.',
              pattern: { value: EMAIL_PATTERN, message: 'Enter a valid email address.' },
            })}
          />
          <Button type="submit" variant="primary" loading={isSubmitting} className="w-full">
            <FiMail size={16} />
            Send reset link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
