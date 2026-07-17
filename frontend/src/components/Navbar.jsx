import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Logo from './ui/Logo.jsx';
import Button from './ui/Button.jsx';
import Avatar from './ui/Avatar.jsx';
import { useScrolled } from '../hooks/useScrolled.js';
import { useAuth } from '../hooks/useAuth.js';
import { siteConfig } from '../config/siteConfig.js';
import { cn } from '../utils/cn.js';

/**
 * Sticky, responsive top navigation. Becomes solid on scroll and collapses to
 * a slide-down menu on mobile. Auth actions route to the login/signup pages, or
 * to the user's account when already signed in.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const closeMenu = () => setOpen(false);

  const go = (path) => {
    closeMenu();
    navigate(path);
  };

  const authActions = (
    <>
      <Button variant="ghost" onClick={() => go('/login')}>
        Login
      </Button>
      <Button variant="secondary" onClick={() => go('/signup')}>
        Sign Up
      </Button>
      <Button variant="accent" onClick={() => go('/signup')}>
        Get Started
      </Button>
    </>
  );

  const accountActions = (
    <Button variant="primary" onClick={() => go('/profile')}>
      <Avatar user={user} size={22} className="!h-5 !w-5 text-[10px]" />
      My account
    </Button>
  );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-slate-200/70 bg-white/80 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      )}
    >
      <nav className="section-container flex h-16 items-center justify-between">
        <Logo to="/" />

        <ul className="hidden items-center gap-8 md:flex">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? accountActions : authActions}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-slate-200 bg-white md:hidden"
          >
            <div className="section-container flex flex-col gap-4 py-6">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-base font-medium text-slate-700 hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-3">
                {isAuthenticated ? accountActions : authActions}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
