import { motion } from 'framer-motion';
import {
  FiShield,
  FiUmbrella,
  FiCreditCard,
  FiHome,
  FiTrendingUp,
  FiCalendar,
  FiBell,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi';

/**
 * Premium hero illustration: a secure document vault with category cards
 * (insurance, bank, property, investments) plus floating reminder / notification
 * / family-protection accents. Purely illustrative — no statistics or money —
 * so it reads well for first-time users with no data. Animation is subtle.
 */
const categories = [
  { icon: FiUmbrella, label: 'Insurance', tone: 'text-primary bg-primary/10' },
  { icon: FiCreditCard, label: 'Bank', tone: 'text-secondary-dark bg-secondary/10' },
  { icon: FiHome, label: 'Property', tone: 'text-accent-dark bg-accent/10' },
  { icon: FiTrendingUp, label: 'Investments', tone: 'text-primary bg-primary/10' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function VaultShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Main vault card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
              <FiShield className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Secure Vault</p>
              <p className="text-xs text-slate-500">Encrypted &amp; nominee-ready</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-2.5 py-1 text-xs font-medium text-secondary-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Protected
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {categories.map((category, i) => (
            <motion.div
              key={category.label}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="rounded-2xl border border-slate-100 bg-white px-4 py-4 shadow-sm"
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${category.tone}`}>
                <category.icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-semibold text-slate-800">{category.label}</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-slate-200" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3">
          <FiUsers className="h-4 w-4 text-primary" />
          <span className="text-sm text-slate-600">Family protection &amp; nominees configured</span>
          <FiCheckCircle className="ml-auto h-4 w-4 text-secondary" />
        </div>
      </motion.div>

      {/* Floating reminder chip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.6 },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
        }}
        className="absolute -left-6 -top-5 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-lg lg:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent-dark">
          <FiCalendar className="h-4 w-4" />
        </span>
        <div className="pr-1">
          <p className="text-xs font-semibold text-slate-800">Renewal reminder</p>
          <p className="text-[11px] text-slate-500">Policy due in 7 days</p>
        </div>
      </motion.div>

      {/* Floating notification chip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.9 },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
        }}
        className="absolute -right-6 -bottom-5 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-lg lg:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/15 text-secondary-dark">
          <FiBell className="h-4 w-4" />
        </span>
        <div className="pr-1">
          <p className="text-xs font-semibold text-slate-800">Nominee updated</p>
          <p className="text-[11px] text-slate-500">Everything is in order</p>
        </div>
      </motion.div>

      {/* Soft ambient glow */}
      <div className="absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 -z-10 h-44 w-44 rounded-full bg-primary/10 blur-3xl" />
    </div>
  );
}
