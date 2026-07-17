import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AccountLayout from '../layouts/AccountLayout.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import TextField from '../components/ui/TextField.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { fadeInUp } from '../animations/variants.js';

const PROVIDER_LABEL = { password: 'Email & Password', 'google.com': 'Google' };

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '—';

/**
 * Profile page: shows account details and lets the user edit their name and
 * avatar URL.
 */
export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      photoURL: user?.photoURL ?? '',
    },
  });

  const onSubmit = async (values) => {
    try {
      await updateProfile(values);
      toast.success('Profile updated.');
      setEditing(false);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const cancelEdit = () => {
    reset({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      photoURL: user?.photoURL ?? '',
    });
    setEditing(false);
  };

  return (
    <AccountLayout>
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Your profile</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your personal information.</p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <Avatar user={user} size={72} className="text-2xl" />
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold text-slate-900">
                {user?.firstName} {user?.lastName}
              </h2>
              <p className="text-sm text-slate-500">{user?.email}</p>
              <span
                className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  user?.emailVerified
                    ? 'bg-secondary/10 text-secondary-dark'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {user?.emailVerified ? <FiCheckCircle size={13} /> : <FiAlertCircle size={13} />}
                {user?.emailVerified ? 'Email verified' : 'Email not verified'}
              </span>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Sign-in method</dt>
              <dd className="mt-1 text-sm text-slate-700">{PROVIDER_LABEL[user?.provider] ?? user?.provider}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Member since</dt>
              <dd className="mt-1 text-sm text-slate-700">{formatDate(user?.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Last login</dt>
              <dd className="mt-1 text-sm text-slate-700">{formatDate(user?.lastLogin)}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Role</dt>
              <dd className="mt-1 text-sm capitalize text-slate-700">{user?.role}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Edit profile</h3>
            {!editing && (
              <Button variant="outline" onClick={() => setEditing(true)}>
                Edit
              </Button>
            )}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField
                id="firstName"
                label="First name"
                disabled={!editing}
                error={errors.firstName?.message}
                {...register('firstName', { required: 'First name is required.' })}
              />
              <TextField
                id="lastName"
                label="Last name"
                disabled={!editing}
                error={errors.lastName?.message}
                {...register('lastName')}
              />
            </div>
            <TextField
              id="photoURL"
              label="Avatar URL"
              placeholder="https://…"
              disabled={!editing}
              error={errors.photoURL?.message}
              {...register('photoURL', {
                pattern: { value: /^https?:\/\/.+/i, message: 'Enter a valid URL.' },
              })}
            />

            {editing && (
              <div className="flex gap-3">
                <Button type="submit" variant="primary" loading={isSubmitting}>
                  Save changes
                </Button>
                <Button type="button" variant="ghost" onClick={cancelEdit}>
                  Cancel
                </Button>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </AccountLayout>
  );
}
