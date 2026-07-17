import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Logo from '../components/ui/Logo.jsx';
import { fadeInUp } from '../animations/variants.js';
import { siteConfig } from '../config/siteConfig.js';

/**
 * Centered layout for authentication pages (login, signup, reset, verify). Keeps
 * the premium brand feel — soft radial background and glass card — consistent
 * with the landing page while staying focused on a single task.
 */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" aria-hidden="true" />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-6 flex justify-center">
          <Logo to="/" />
        </div>

        <div className="auth-card">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
          </div>
          {children}
        </div>

        {footer && <div className="mt-5 text-center text-sm text-slate-600">{footer}</div>}

        <p className="mt-6 text-center text-xs text-slate-400">
          <Link to="/" className="hover:text-slate-600">
            ← Back to {siteConfig.name}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
