import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../layouts/AuthLayout.jsx';
import TextField from '../components/ui/TextField.jsx';
import PasswordField from '../components/ui/PasswordField.jsx';
import PasswordStrengthMeter from '../components/ui/PasswordStrengthMeter.jsx';
import GoogleButton from '../components/ui/GoogleButton.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { isPasswordStrong } from '../utils/password.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Premium signup page: live-validated form, password strength meter, and Google
 * sign-in. On success the user is sent to email verification.
 */
export default function Signup() {
  const navigate = useNavigate();
  const { signup, loginWithGoogle } = useAuth();
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onChange' });

  const password = watch('password', '');

  const onSubmit = async (values) => {
    try {
      await signup({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
      });
      toast.success('Account created! Please verify your email.');
      navigate('/verify-email', { replace: true });
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      toast.success('Welcome to TrustNest!');
      navigate('/profile', { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start protecting your financial legacy today."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary hover:text-primary-light">
            Login
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="firstName"
            label="First name"
            placeholder="Ava"
            autoComplete="given-name"
            error={errors.firstName?.message}
            {...register('firstName', {
              required: 'First name is required.',
              maxLength: { value: 100, message: 'Too long.' },
            })}
          />
          <TextField
            id="lastName"
            label="Last name"
            placeholder="Whitfield"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...register('lastName', {
              maxLength: { value: 100, message: 'Too long.' },
            })}
          />
        </div>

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

        <div>
          <PasswordField
            id="password"
            label="Password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required.',
              validate: (value) =>
                isPasswordStrong(value) || 'Password does not meet all requirements.',
            })}
          />
          <PasswordStrengthMeter value={password} />
        </div>

        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Please confirm your password.',
            validate: (value) => value === password || 'Passwords do not match.',
          })}
        />

        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
            {...register('agree', { required: 'You must accept the terms to continue.' })}
          />
          <span>
            I agree to the{' '}
            <a href="#" className="font-medium text-primary hover:text-primary-light">
              Terms &amp; Privacy Policy
            </a>
          </span>
        </label>
        {errors.agree && <p className="input-hint-error -mt-2">{errors.agree.message}</p>}

        <Button type="submit" variant="primary" loading={isSubmitting} className="w-full">
          Create Account
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        OR
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <GoogleButton onClick={handleGoogle} loading={googleLoading} />
    </AuthLayout>
  );
}
