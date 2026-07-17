import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMoon, FiSun, FiLogOut, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AccountLayout from '../layouts/AccountLayout.jsx';
import Toggle from '../components/ui/Toggle.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useTheme } from '../hooks/useTheme.js';
import { fadeInUp } from '../animations/variants.js';

const NOTIFICATIONS_KEY = 'trustnest-notifications';

const SettingRow = ({ title, description, children }) => (
  <div className="flex items-center justify-between gap-4 py-4">
    <div>
      <p className="text-sm font-medium text-slate-800">{title}</p>
      {description && <p className="text-xs text-slate-500">{description}</p>}
    </div>
    {children}
  </div>
);

/**
 * Settings page: appearance (dark/light), notification preference, a
 * future-ready language selector, and account actions (logout, delete).
 */
export default function Settings() {
  const navigate = useNavigate();
  const { logout, deleteAccount } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [notifications, setNotifications] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setNotifications(window.localStorage.getItem(NOTIFICATIONS_KEY) !== 'off');
  }, []);

  const handleNotifications = (value) => {
    setNotifications(value);
    window.localStorage.setItem(NOTIFICATIONS_KEY, value ? 'on' : 'off');
    toast.success(`Notifications ${value ? 'enabled' : 'disabled'}.`);
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully.');
    navigate('/login', { replace: true });
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      toast.success('Your account has been deleted.');
      navigate('/', { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  return (
    <AccountLayout>
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your preferences and account.</p>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm">
          <h2 className="border-b border-slate-100 py-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Appearance
          </h2>
          <SettingRow title="Dark mode" description="Switch between light and dark themes.">
            <div className="flex items-center gap-2 text-slate-400">
              {theme === 'dark' ? <FiMoon size={16} /> : <FiSun size={16} />}
              <Toggle checked={theme === 'dark'} onChange={toggleTheme} label="Toggle dark mode" />
            </div>
          </SettingRow>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm">
          <h2 className="border-b border-slate-100 py-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Preferences
          </h2>
          <SettingRow title="Email notifications" description="Receive product and security updates.">
            <Toggle checked={notifications} onChange={handleNotifications} label="Toggle notifications" />
          </SettingRow>
          <SettingRow title="Language" description="More languages are coming soon.">
            <select
              disabled
              className="input-field max-w-[10rem] cursor-not-allowed"
              defaultValue="en"
            >
              <option value="en">English</option>
            </select>
          </SettingRow>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 shadow-sm">
          <h2 className="border-b border-slate-100 py-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Account
          </h2>
          <SettingRow title="Log out" description="Sign out of this device.">
            <Button variant="outline" onClick={handleLogout}>
              <FiLogOut size={16} />
              Log out
            </Button>
          </SettingRow>
          <SettingRow title="Delete account" description="Permanently remove your account and data.">
            <Button
              variant="ghost"
              className="text-red-600 hover:bg-red-50"
              onClick={() => setConfirmOpen(true)}
            >
              <FiTrash2 size={16} />
              Delete
            </Button>
          </SettingRow>
        </section>
      </motion.div>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Delete your account?">
        <p className="text-sm text-slate-600">
          This action is permanent and cannot be undone. All of your data will be removed and you
          will be signed out.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            className="!bg-red-600 hover:!bg-red-700 focus:!ring-red-400"
            loading={deleting}
            onClick={handleDelete}
          >
            Delete account
          </Button>
        </div>
      </Modal>
    </AccountLayout>
  );
}
